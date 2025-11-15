import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 30 },

    dob: { type: String, required: true },
    age: { type: Number },

    doj: { type: String, required: true },

    address: { type: String, maxlength: 100 },
    city: { type: String },
    state: { type: String },
    country: { type: String },

    mobile: {
      type: String,
      required: true,
      match: [/^[0-9]{10}$/, "Mobile must be 10 digits"],
    },

    // High School
    hsClass: String,
    hsCollege: String,
    hsObtained: Number,
    hsTotal: Number,
    hsPercent: Number,

    // Intermediate
    interClass: String,
    interCollege: String,
    interObtained: Number,
    interTotal: Number,
    interPercent: Number,

    overallPercent: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
