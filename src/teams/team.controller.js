import TeamService from "./team.service.js";

export default class TeamController {
  static async create(req, res) {
    try {
      const body = req.body;

      const newTeam = await TeamService.create(
        {
          name: body.name,
          description: body.description,
          manager: body.manager,
          members: body.members,
        },
        req.user,
      );

      res.status(201).json({ newTeam });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const teams = await TeamService.getAll(req.user);

      res.status(200).json({ teams });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getOne(req, res) {
    try {
      const team = await TeamService.findById(req.params.id, req.user);

      if (!team) {
        return res.status(404).json({ message: "Team not found" });
      }

      res.status(200).json({ team });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const updatedTeam = await TeamService.update(
        req.params.id,
        {
          name: req.body.name,
          description: req.body.description,
          manager: req.body.manager,
          members: req.body.members,
        },
        req.user,
      );

      if (!updatedTeam) {
        return res.status(404).json({ message: "Team not found" });
      }

      res.status(200).json({ updatedTeam });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async softDelete(req, res) {
    try {
      const deletedTeam = await TeamService.softDelete(req.params.id, req.user);

      if (!deletedTeam) {
        return res.status(404).json({ message: "Team not found" });
      }

      res.status(200).json({
        message: "Team deleted successfully",
        deletedTeam,
      });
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
