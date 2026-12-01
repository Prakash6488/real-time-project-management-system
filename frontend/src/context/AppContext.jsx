import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { request } from "../services/api";

const AppContext = createContext();

const sampleMembers = [
  {
    id: "demo1",
    name: "Prakash Kumar",
    email: "prakash@example.com",
    avatar: "PK",
  },
  { id: "demo2", name: "Amit Sharma", email: "amit@example.com", avatar: "AS" },
  { id: "demo3", name: "Neha Singh", email: "neha@example.com", avatar: "NS" },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [sampleTeam, setSampleTeam] = useState(sampleMembers);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Read the saved login token when the app starts.
  useEffect(() => {
    const savedUser = localStorage.getItem("taskflowUser");
    const token = localStorage.getItem("taskflowToken");

    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Load projects, tasks and activity after login.
  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  async function loadData() {
    try {
      const projectData = await request("/projects");
      const taskData = await request("/tasks");
      const activityData = await request("/activities");
      const teamData = await request("/team");

      setProjects(projectData);
      setTasks(taskData);
      setActivities(activityData);
      setSampleTeam(teamData);
    } catch (error) {
      setNotice(error.message);
    }
  }

  // Connect to Socket.IO so other logged-in users can see live changes.
  useEffect(() => {
    if (!user) return;

    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      auth: { token: localStorage.getItem("taskflowToken") },
    });

    socket.on("onlineUsers", function (users) {
      setOnlineUsers(users);
    });

    socket.on("projectCreated", function (project) {
      setProjects(function (oldProjects) {
        return [project, ...oldProjects];
      });
    });

    socket.on("projectUpdated", function (project) {
      setProjects(function (oldProjects) {
        return oldProjects.map(function (item) {
          if (item._id === project._id) return project;
          return item;
        });
      });
    });

    socket.on("projectDeleted", function (id) {
      setProjects(function (oldProjects) {
        return oldProjects.filter(function (item) {
          return item._id !== id;
        });
      });
    });

    socket.on("taskCreated", function (task) {
  setTasks(function (oldTasks) {
    if (oldTasks.some(item => item._id === task._id)) {
      return oldTasks;
    }
    return [task, ...oldTasks];
  });
});

    socket.on("taskUpdated", function (task) {
      setTasks(function (oldTasks) {
        return oldTasks.map(function (item) {
          if (item._id === task._id) return task;
          return item;
        });
      });
    });

    socket.on("taskDeleted", function (id) {
      setTasks(function (oldTasks) {
        return oldTasks.filter(function (item) {
          return item._id !== id;
        });
      });
    });

    socket.on("activityCreated", function (activity) {
      setActivities(function (oldActivities) {
        return [activity, ...oldActivities];
      });
    });

    return function () {
      socket.disconnect();
    };
  }, [user]);

  async function login(email, password) {
    setLoading(true);
    try {
      const result = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email, password: password }),
      });

      localStorage.setItem("taskflowToken", result.token);
      localStorage.setItem("taskflowUser", JSON.stringify(result.user));
      setUser(result.user);
      setNotice("Welcome back!");
      return true;
    } catch (error) {
      setNotice(error.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function register(name, email, password) {
    setLoading(true);
    try {
      const result = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name: name, email: email, password: password }),
      });

      localStorage.setItem("taskflowToken", result.token);
      localStorage.setItem("taskflowUser", JSON.stringify(result.user));
      setUser(result.user);
      setNotice("Account created successfully.");
      return true;
    } catch (error) {
      setNotice(error.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("taskflowToken");
    localStorage.removeItem("taskflowUser");
    setUser(null);
    setProjects([]);
    setTasks([]);
    setActivities([]);
    setNotice("You have logged out.");
  }

  async function addProject(project) {
    try {
      const newProject = await request("/projects", {
        method: "POST",
        body: JSON.stringify(project),
      });
      setProjects([newProject, ...projects]);
      setNotice("Project created.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function updateProject(project) {
    try {
      const updatedProject = await request("/projects/" + project._id, {
        method: "PUT",
        body: JSON.stringify(project),
      });
      setProjects(
        projects.map(function (item) {
          if (item._id === updatedProject._id) return updatedProject;
          return item;
        }),
      );
      setNotice("Project updated.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function deleteProject(id) {
    try {
      await request("/projects/" + id, { method: "DELETE" });
      setProjects(
        projects.filter(function (item) {
          return item._id !== id;
        }),
      );
      setTasks(
        tasks.filter(function (item) {
          return item.projectId !== id;
        }),
      );
      setNotice("Project deleted.");
    } catch (error) {
      setNotice(error.message);
    }
  }

 async function addTask(task) {
  try {
    const newTask = await request("/tasks", {
      method: "POST",
      body: JSON.stringify(task),
    });

    setTasks(function (oldTasks) {
      if (oldTasks.some(item => item._id === newTask._id)) {
        return oldTasks;
      }
      return [newTask, ...oldTasks];
    });

    setNotice("Task created.");
  } catch (error) {
    setNotice(error.message);
  }
}

  async function updateTask(task) {
    try {
      const updatedTask = await request("/tasks/" + task._id, {
        method: "PUT",
        body: JSON.stringify(task),
      });
      setTasks(
        tasks.map(function (item) {
          if (item._id === updatedTask._id) return updatedTask;
          return item;
        }),
      );
      setNotice("Task updated.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function deleteTask(id) {
    try {
      await request("/tasks/" + id, { method: "DELETE" });
      setTasks(
        tasks.filter(function (item) {
          return item._id !== id;
        }),
      );
      setNotice("Task deleted.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function addMember(projectId, memberId) {
    try {
      const updatedProject = await request(
        "/projects/" + projectId + "/members",
        {
          method: "POST",
          body: JSON.stringify({ memberId: memberId }),
        },
      );
      setProjects(
        projects.map(function (item) {
          if (item._id === updatedProject._id) return updatedProject;
          return item;
        }),
      );
      setNotice("Member added.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  async function removeMember(projectId, memberId) {
    try {
      const updatedProject = await request(
        "/projects/" + projectId + "/members/" + memberId,
        {
          method: "DELETE",
        },
      );
      setProjects(
        projects.map(function (item) {
          if (item._id === updatedProject._id) return updatedProject;
          return item;
        }),
      );
      setNotice("Member removed.");
    } catch (error) {
      setNotice(error.message);
    }
  }

  const value = {
    user: user,
    projects: projects,
    tasks: tasks,
    activities: activities,
    onlineUsers: onlineUsers,
    notice: notice,
    setNotice: setNotice,
    loading: loading,
    login: login,
    register: register,
    logout: logout,
    addProject: addProject,
    updateProject: updateProject,
    deleteProject: deleteProject,
    addTask: addTask,
    updateTask: updateTask,
    deleteTask: deleteTask,
    addMember: addMember,
    removeMember: removeMember,
    sampleMembers: sampleTeam,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
