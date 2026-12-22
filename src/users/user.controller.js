import UserService from "./user.service.js";

export default class UserController {
  static async create(req, res) {
    try {
      const body = req.body;

      const newUser = await UserService.create({
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        password: body.password,
        role: "organizationAdmin",
        organization: body.organization,
      });

      const {
        password,
        refreshTokenHash,
        refreshTokenExpiresAt,
        resetPasswordTokenHash,
        resetPasswordExpiresAt,
        ...safeUser
      } = newUser.toObject();

      res.status(201).json({ newUser: safeUser });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async login(req, res) {
    try {
      const body = req.body;

      const returnedValue = await UserService.login({
        email: body.email,
        password: body.password,
      });

      res.status(200).json({
        accessToken: returnedValue.accessToken,
        refreshToken: returnedValue.refreshToken,
        user: returnedValue.user,
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  static async refresh(req, res) {
    try {
      const { refreshToken } = req.body;

      const returnedValue = await UserService.refreshAccessToken(refreshToken);

      res.status(200).json({
        accessToken: returnedValue.accessToken,
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  static async logout(req, res) {
    try {
      await UserService.logout(req.user._id);

      res.status(200).json({
        message: "Logged out successfully",
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async forgotPassword(req, res) {
    try {
      await UserService.forgotPassword(req.body.email);

      res.status(200).json({
        message:
          "If the account exists, password reset instructions will be sent.",
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async resetPassword(req, res) {
    try {
      await UserService.resetPassword(req.body.token, req.body.newPassword);

      res.status(200).json({
        message: "Password reset successfully. Please log in again.",
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async createEmployee(req, res) {
    try {
      const newEmployee = await UserService.createEmployee(
        {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          email: req.body.email,
          password: req.body.password,
          role: req.body.role,
        },
        req.user,
      );

      const {
        password,
        refreshTokenHash,
        refreshTokenExpiresAt,
        resetPasswordTokenHash,
        resetPasswordExpiresAt,
        ...safeEmployee
      } = newEmployee.toObject();

      res.status(201).json({ newEmployee: safeEmployee });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getEmployees(req, res) {
    try {
      const employees = await UserService.getEmployees(req.user);

      res.status(200).json({ employees });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async updateEmployee(req, res) {
    try {
      const updatedEmployee = await UserService.updateEmployee(
        req.params.id,
        {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          email: req.body.email,
          role: req.body.role,
        },
        req.user,
      );

      if (!updatedEmployee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      res.status(200).json({ updatedEmployee });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}
