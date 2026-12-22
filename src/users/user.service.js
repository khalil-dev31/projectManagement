import userModel from "./user.model.js";
import bcryptjs from "bcryptjs";
import pkg from "jsonwebtoken";
import { randomBytes, createHash } from "crypto";
import { sendEmail } from "../config/email.js";

const { hash, compare } = bcryptjs;
const { sign } = pkg;

export default class UserService {
  static async create(params) {
    const { firstName, lastName, email, password, role, organization } = params;

    const existingUser = await userModel.findOne({
      email,
      deletedAt: null,
    });

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const hashedPassword = await hash(password, 12);

    const newUser = await new userModel({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role,
      organization,
    }).save();

    return newUser;
  }

  static async login({ email, password }) {
    const user = await userModel.findOne({
      email,
      deletedAt: null,
    });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const passChecker = await compare(password, user.password);

    if (!passChecker) {
      throw new Error("Invalid email or password");
    }
    const { refreshToken, refreshTokenHash } = this.generateRefreshToken();

    user.refreshTokenHash = refreshTokenHash;
    user.refreshTokenExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await user.save();

    const accessToken = await this.signJwt({
      _id: user._id,
      email: user.email,
      role: user.role,
      organization: user.organization,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        organization: user.organization,
      },
    };
  }

  static async signJwt(userPayload) {
    return sign(userPayload, process.env.JWT_SECRET, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1h",
    });
  }
  static generateRefreshToken() {
    const refreshToken = randomBytes(64).toString("hex");

    const refreshTokenHash = createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    return {
      refreshToken,
      refreshTokenHash,
    };
  }

  static async refreshAccessToken(refreshToken) {
    const refreshTokenHash = createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const user = await userModel.findOne({
      refreshTokenHash,
      refreshTokenExpiresAt: { $gt: new Date() },
      deletedAt: null,
    });

    if (!user) {
      throw new Error("Invalid or expired refresh token");
    }

    const accessToken = await this.signJwt({
      _id: user._id,
      email: user.email,
      role: user.role,
      organization: user.organization,
    });

    return { accessToken };
  }

  static async logout(userId) {
    const user = await userModel.findByIdAndUpdate(
      userId,
      {
        refreshTokenHash: null,
        refreshTokenExpiresAt: null,
      },
      { new: true },
    );

    if (!user) {
      throw new Error("User not found");
    }

    return true;
  }

  static async forgotPassword(email) {
    const user = await userModel.findOne({
      email,
      deletedAt: null,
    });
    console.log("User found:", user ? user.email : "NOT FOUND");

    if (!user) {
      return true;
    }

    const resetToken = randomBytes(32).toString("hex");

    const resetPasswordTokenHash = createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordTokenHash = resetPasswordTokenHash;
    user.resetPasswordExpiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await user.save();
    console.log("Attempting to send reset email...");

    await sendEmail({
      to: user.email,
      subject: "Password Reset Request",
      html: `
      <h2>Password Reset</h2>
      <p>You requested to reset your password.</p>
      <p>Use the following token in the password reset endpoint:</p>
      <p><strong>${resetToken}</strong></p>
      <p>This token expires in 15 minutes.</p>
      <p>If you did not request this, ignore this email.</p>
    `,
    });
    console.log("Reset email sent successfully");
    return true;
  }

  static async resetPassword(token, newPassword) {
    const resetPasswordTokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await userModel.findOne({
      resetPasswordTokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
      deletedAt: null,
    });

    if (!user) {
      throw new Error("Invalid or expired password reset token");
    }

    user.password = await hash(newPassword, 12);
    user.resetPasswordTokenHash = null;
    user.resetPasswordExpiresAt = null;
    user.refreshTokenHash = null;
    user.refreshTokenExpiresAt = null;

    await user.save();

    return true;
  }

  static async createEmployee(params, user) {
    const { firstName, lastName, email, password, role } = params;

    const allowedRoles = ["employee", "manager"];

    if (role && !allowedRoles.includes(role)) {
      throw new Error("Invalid employee role");
    }

    const existingUser = await userModel.findOne({
      email,
      deletedAt: null,
    });

    if (existingUser) {
      throw new Error("Email already registered");
    }

    const hashedPassword = await hash(password, 12);

    const newUser = await new userModel({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role: role || "employee",
      organization: user.organization,
    }).save();

    return newUser;
  }

  static async getEmployees(user) {
    const employees = await userModel
      .find({
        organization: user.organization,
        role: { $in: ["employee", "manager"] },
        deletedAt: null,
      })
      .select("-password -refreshTokenHash -refreshTokenExpiresAt");

    return employees;
  }

  static async updateEmployee(employeeId, params, user) {
    const allowedRoles = ["employee", "manager"];

    if (params.role && !allowedRoles.includes(params.role)) {
      throw new Error("Invalid employee role");
    }
    const updatedEmployee = await userModel
      .findOneAndUpdate(
        {
          _id: employeeId,
          organization: user.organization,
          role: { $in: ["employee", "manager"] },
          deletedAt: null,
        },
        {
          firstName: params.firstName,
          lastName: params.lastName,
          email: params.email,
          role: params.role,
        },

        { new: true, runValidators: true },
      )
      .select("-password -refreshTokenHash -refreshTokenExpiresAt");

    return updatedEmployee;
  }
}
