const { z } = require("zod");

exports.workoutSchema = z.object({
  name: z.string().min(1, "Workout name is required"),
  sets: z.number().int().min(1, "Sets must be at least 1"),
  reps: z.number().int().min(1, "Reps must be at least 1"),
});
