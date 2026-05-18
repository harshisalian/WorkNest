// controllers/reportController.js

const Task = require("../models/Task");
const User = require("../models/User");
const excelJS = require("exceljs");

// Export Tasks Report
const exportTasksReport = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    const workbook = new excelJS.Workbook();

    const worksheet = workbook.addWorksheet("Tasks Report");

    worksheet.columns = [
      { header: "Task Title", key: "title", width: 30 },
      { header: "Description", key: "description", width: 40 },
      { header: "Assigned To", key: "assignedTo", width: 30 },
      { header: "Priority", key: "priority", width: 15 },
      { header: "Status", key: "status", width: 20 },
      { header: "Due Date", key: "dueDate", width: 25 },
    ];

    tasks.forEach((task) => {
      worksheet.addRow({
        title: task.title,
        description: task.description,
        assignedTo: task.assignedTo?.name || "Unassigned",
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "N/A",
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=tasks-report.xlsx"
    );

    await workbook.xlsx.write(res);

    res.end();
  } catch (error) {
    res.status(500).json({
      message: "Error exporting tasks",
      error: error.message,
    });
  }
};

// Export Users Report
const exportUsersReport = async (req, res) => {
  try {
    const users = await User.find();

    const tasks = await Task.find().populate(
      "assignedTo",
      "name email"
    );

    const userTaskMap = {};

    users.forEach((user) => {
      userTaskMap[user._id] = {
        name: user.name,
        email: user.email,
        taskCount: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0,
      };
    });

    tasks.forEach((task) => {
      if (task.assignedTo?._id) {
        const userId = task.assignedTo._id.toString();

        if (userTaskMap[userId]) {
          userTaskMap[userId].taskCount += 1;

          if (task.status === "pending") {
            userTaskMap[userId].pendingTasks += 1;
          }

          if (task.status === "in-progress") {
            userTaskMap[userId].inProgressTasks += 1;
          }

          if (task.status === "completed") {
            userTaskMap[userId].completedTasks += 1;
          }
        }
      }
    });

    const workbook = new excelJS.Workbook();

    const worksheet = workbook.addWorksheet("User Task Report");

    worksheet.columns = [
      { header: "User Name", key: "name", width: 30 },
      { header: "Email", key: "email", width: 40 },
      { header: "Total Assigned Tasks", key: "taskCount", width: 20 },
      { header: "Pending Tasks", key: "pendingTasks", width: 20 },
      {
        header: "In Progress Tasks",
        key: "inProgressTasks",
        width: 20,
      },
      { header: "Completed Tasks", key: "completedTasks", width: 20 },
    ];

    Object.values(userTaskMap).forEach((user) => {
      worksheet.addRow(user);
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=users-report.xlsx"
    );

    await workbook.xlsx.write(res);

    res.end();
  } catch (error) {
    res.status(500).json({
      message: "Error exporting tasks",
      error: error.message,
    });
  }
};

module.exports = {
  exportTasksReport,
  exportUsersReport,
};