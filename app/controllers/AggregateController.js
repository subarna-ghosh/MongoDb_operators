const Employee = require("../models/Employee");
class aggregateController {
  async createEmployees(req, res) {
    try {
      const employees = [
        {
          name: "John Doe",
          department: "IT",
          salary: 50000,
          age: 28,
          city: "Kolkata",
          job_role: "Backend Developer",
          joiningDate: "2024-01-15",
          status: "active",
        },
        {
          name: "Amit Sharma",
          department: "HR",
          salary: 42000,
          age: 32,
          city: "Delhi",
          job_role: "HR Manager",
          joiningDate: "2023-05-20",
          status: "active",
        },
        {
          name: "Priya Sen",
          department: "Finance",
          salary: 60000,
          age: 30,
          city: "Mumbai",
          job_role: "Accountant",
          joiningDate: "2022-11-10",
          status: "inactive",
        },
        {
          name: "Rahul Roy",
          department: "IT",
          salary: 75000,
          age: 27,
          city: "Bangalore",
          job_role: "Full Stack Developer",
          joiningDate: "2021-08-12",
          status: "active",
        },
        {
          name: "Sneha Das",
          department: "Marketing",
          salary: 47000,
          age: 26,
          city: "Kolkata",
          job_role: "SEO Specialist",
          joiningDate: "2024-03-18",
          status: "active",
        },
        {
          name: "Arjun Mehta",
          department: "Sales",
          salary: 52000,
          age: 35,
          city: "Pune",
          job_role: "Sales Executive",
          joiningDate: "2020-06-25",
          status: "inactive",
        },
        {
          name: "Neha Kapoor",
          department: "IT",
          salary: 68000,
          age: 29,
          city: "Hyderabad",
          job_role: "React Developer",
          joiningDate: "2022-09-14",
          status: "active",
        },
        {
          name: "Rohit Singh",
          department: "Support",
          salary: 39000,
          age: 31,
          city: "Chennai",
          job_role: "Technical Support",
          joiningDate: "2021-04-09",
          status: "active",
        },
        {
          name: "Pooja Verma",
          department: "Finance",
          salary: 58000,
          age: 33,
          city: "Delhi",
          job_role: "Financial Analyst",
          joiningDate: "2019-12-01",
          status: "inactive",
        },
        {
          name: "Karan Malhotra",
          department: "IT",
          salary: 82000,
          age: 25,
          city: "Noida",
          job_role: "Node.js Developer",
          joiningDate: "2023-01-30",
          status: "active",
        },
        {
          name: "Ananya Ghosh",
          department: "Design",
          salary: 45000,
          age: 24,
          city: "Kolkata",
          job_role: "UI Designer",
          joiningDate: "2024-02-11",
          status: "active",
        },
        {
          name: "Vikram Patel",
          department: "Operations",
          salary: 54000,
          age: 36,
          city: "Ahmedabad",
          job_role: "Operations Manager",
          joiningDate: "2018-07-21",
          status: "inactive",
        },
        {
          name: "Simran Kaur",
          department: "Marketing",
          salary: 49000,
          age: 27,
          city: "Chandigarh",
          job_role: "Content Strategist",
          joiningDate: "2022-05-16",
          status: "active",
        },
        {
          name: "Aditya Rao",
          department: "IT",
          salary: 91000,
          age: 34,
          city: "Bangalore",
          job_role: "Software Architect",
          joiningDate: "2017-03-08",
          status: "active",
        },
        {
          name: "Meera Iyer",
          department: "HR",
          salary: 46000,
          age: 29,
          city: "Chennai",
          job_role: "Recruiter",
          joiningDate: "2021-10-13",
          status: "inactive",
        },
        {
          name: "Sourav Dutta",
          department: "IT",
          salary: 72000,
          age: 28,
          city: "Kolkata",
          job_role: "DevOps Engineer",
          joiningDate: "2020-09-05",
          status: "active",
        },
        {
          name: "Nikita Jain",
          department: "Sales",
          salary: 51000,
          age: 31,
          city: "Jaipur",
          job_role: "Business Development Executive",
          joiningDate: "2023-06-19",
          status: "active",
        },
        {
          name: "Harsh Agarwal",
          department: "Support",
          salary: 41000,
          age: 26,
          city: "Lucknow",
          job_role: "Customer Support Executive",
          joiningDate: "2024-04-01",
          status: "active",
        },
        {
          name: "Tina Fernandes",
          department: "Design",
          salary: 53000,
          age: 30,
          city: "Goa",
          job_role: "Graphic Designer",
          joiningDate: "2021-11-27",
          status: "inactive",
        },
        {
          name: "Yash Thakur",
          department: "IT",
          salary: 67000,
          age: 27,
          city: "Indore",
          job_role: "Laravel Developer",
          joiningDate: "2022-08-22",
          status: "active",
        },
      ];
      const data = await Employee.insertMany(employees);
      return res.status(201).json({
        success: true,
        message: "employees created successfully!",
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async match1(req, res) {
    try {
      const data = await Employee.aggregate([{ $match: { department: "IT" } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async match2(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { salary: { $gt: 50000 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async match3(req, res) {
    try {
      const data = await Employee.aggregate([{ $match: { status: "active" } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async match4(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { age: { $gte: 25, $lte: 35 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async match5(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { city: "Kolkata", salary: { $gte: 40000 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group1(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", total_employees: { $sum: 1 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group2(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", total_salary: { $sum: "$salary" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group3(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", avg_salary: { $avg: "$salary" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group4(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", max_salary: { $max: "$salary" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group5(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", max_salary: { $min: "$salary" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group6(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$city", total_employees: { $sum: 1 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async group7(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", total_employees: { $sum: 1 } } },
        { $match: { total_employees: { $gt: 5 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sort1(req, res) {
    try {
      const data = await Employee.aggregate([{ $sort: { salary: 1 } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sort2(req, res) {
    try {
      const data = await Employee.aggregate([{ $sort: { salary: -1 } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sort3(req, res) {
    try {
      const data = await Employee.aggregate([{ $sort: { age: -1 } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sort4(req, res) {
    try {
      const data = await Employee.aggregate([
        { $sort: { department: 1, salary: -1 } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async limit1(req, res) {
    try {
      const data = await Employee.aggregate([
        { $sort: { salary: -1 } },
        { $limit: 5 },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async limit2(req, res) {
    try {
      const data = await Employee.aggregate([{ $limit: 10 }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async limit3(req, res) {
    try {
      const data = await Employee.aggregate([
        { $sort: { age: 1 } },
        { $limit: 3 },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async skip1(req, res) {
    try {
      const data = await Employee.aggregate([{ $skip: 5 }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async skip2(req, res) {
    try {
      const limit = Number(req.query.limit) || 10;
      const page = Number(req.query.page) || 1;
      const skip = (page - 1) * limit;
      const data = await Employee.aggregate([
        { $skip: skip },
        { $limit: limit },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async skip3(req, res) {
    try {
      const limit = Number(req.query.limit) || 20;
      const page = Number(req.query.page) || 1;
      const skip = (page - 1) * limit;
      const data = await Employee.aggregate([
        { $skip: skip },
        { $limit: limit },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async addFields1(req, res) {
    try {
      const data = await Employee.aggregate([
        { $addFields: { bonus: { $multiply: ["$salary", 0.1] } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async addFields2(req, res) {
    try {
      const data = await Employee.aggregate([
        { $addFields: { annualSalary: { $multiply: ["$salary", 12] } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async addFields3(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { salary: { $gte: 70000 } } },
        { $addFields: { salaryCategory: "High" } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async addFields4(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: { Full_Name: { $concat: ["$name", "-", "$department"] } },
        },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sample1(req, res) {
    try {
      const data = await Employee.aggregate([{ $sample: { size: 5 } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async sample2(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { department: "IT" } },
        { $sample: { size: 3 } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async mixed1(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { status: "active" } },
        { $group: { _id: "$department", averageSalary: { $avg: "$salary" } } },
        { $sort: { averageSalary: -1 } },
        { $limit: 5 },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async mixed2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            totalSalary: { $sum: "$salary" },
            averageSalary: { $avg: "$salary" },
            maximumSalary: { $max: "$salary" },
            minimumSalary: { $min: "$salary" },
          },
        },
        { $sort: { averageSalary: -1 } },
      ]);
      return res.status(200).json({
        success: true,
        message: "generated department report successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus1(req, res) {
    try {
      const data = await Employee.aggregate([
        { $sort: { salary: -1 } },
        { $skip: 1 },
        { $limit: 1 },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus2(req, res) {
    try {
      const data = await Employee.aggregate([{ $sort: { joiningDate: -1 } }]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus3(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", employeeNames: { $push: "$name" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus4(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$city", averageSalary: { $avg: "$salary" } } },
        { $match: { averageSalary: { $gt: 50000 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus5(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", totalEmployees: { $sum: 1 } } },
        { $sort: { totalEmployees: -1 } },
        { $limit: 3 },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus6(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            experienceYears: {
              $floor: {
                $divide: [
                  { $subtract: [new Date(), "$joiningDate"] },
                  1000 * 60 * 60 * 24 * 365,
                ],
              },
            },
          },
        },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus7(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$name", count: { $sum: 1 } } },
        { $match: { count: { $gt: 1 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus8(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", averageSalary: { $avg: "$salary" } } },
        { $match: { averageSalary: { $gt: 60000 } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus9(req, res) {
    try {
      const data = await Employee.aggregate([
        { $group: { _id: "$department", employeeName: { $first: "$name" } } },
      ]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async bonus10(req, res) {
    try {
      const data = await Employee.aggregate([]);
      return res.status(200).json({
        success: true,
        message: "employee fetched successfully!",
        count: data.length,
        data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
}
module.exports = new aggregateController();
