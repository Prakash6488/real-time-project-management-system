import Activity from "../models/Activity.js";

export async function createActivity(user, text, projectId) {
  const activity = await Activity.create({
    user: user._id,
    userName: user.name,
    text: text,
    projectId: projectId || ""
  });

  const savedActivity = await Activity.findById(activity._id).populate("user", "name email avatar");

  if (global.io) {
    global.io.emit("activityCreated", savedActivity);
  }

  return savedActivity;
}
