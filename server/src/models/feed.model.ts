import { Schema, model } from "mongoose";
import { IFeed } from "../types";

const feedSchema = new Schema<IFeed>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

feedSchema.index({ createdAt: -1 });

export const Feed = model<IFeed>("Feed", feedSchema);
