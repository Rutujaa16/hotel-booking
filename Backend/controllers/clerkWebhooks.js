import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhook = async (req, res) => {
  try {
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // IMPORTANT FIX HERE 👇
    const payload = whook.verify(req.rawBody, headers);

    const { type, data } = payload;

    console.log("Webhook event:", type);

    if (type === "user.created") {
      const email = data.email_addresses?.[0]?.email_address;

      await User.create({
        clerkId: data.id,
        name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
        email,
        profileImage: data.profile_image_url,
      });

      return res.status(201).json({ message: "User created" });
    }

    if (type === "user.updated") {
      const email = data.email_addresses?.[0]?.email_address;

      await User.findOneAndUpdate(
        { clerkId: data.id },
        {
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email,
          profileImage: data.profile_image_url,
        }
      );

      return res.status(200).json({ message: "User updated" });
    }

    if (type === "user.deleted") {
      await User.findOneAndDelete({ clerkId: data.id });

      return res.status(200).json({ message: "User deleted" });
    }

    return res.status(200).json({ message: "Ignored" });
  } catch (error) {
    console.log("Webhook Error:", error);
    return res.status(400).json({ message: "Webhook failed" });
  }
};

export default clerkWebhook;