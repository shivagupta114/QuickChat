const Chat = require("../models/Chat");

// Create or Access One-to-One Chat
const accessChat = async (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({
      message: "User ID required",
    });
  }

  try {
    let chat = await Chat.find({
      isGroupChat: false,
      users: {
        $all: [req.user._id, userId],
      },
    })
      .populate("users", "-password")
      .populate("latestMessage");

    if (chat.length > 0) {
      return res.status(200).json(chat[0]);
    }

    const createdChat = await Chat.create({
      chatName: "sender",
      isGroupChat: false,
      users: [
  req.user.id,
  userId,
],
    });

    const fullChat = await Chat.findById(
      createdChat._id
    ).populate("users", "-password");

    res.status(201).json(fullChat);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get Logged-in User Chats
const fetchChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      users: { $in: [req.user._id] },
    })
      .populate("users", "-password")
      .populate("groupAdmin", "-password")
      .populate("latestMessage")
      .sort({ updatedAt: -1 });

    res.status(200).json(chats);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  accessChat,
  fetchChats,
};