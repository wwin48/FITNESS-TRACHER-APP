const express = require("express");
const {
  getWorkout,
  readworkout,
  createWorkout,
  updateWorkout,
  removeWorkout,
  searchFilterWorkout,
  searchFilterAllWorkout,
} = require("../controller/workout");
const { validate } = require("../middlewares/validate");
const { authCheck } = require("../middlewares/authMiddleware");
const { workoutSchema } = require("../validators/workoutValidator");

const router = express.Router();

router.get("/workouts", getWorkout);
router.get("/myworkout", authCheck, getWorkout);
router.get("/workout/:id", authCheck, readworkout);
router.post("/workout", authCheck, validate(workoutSchema), createWorkout);
router.put("/workout/:id", authCheck, updateWorkout);
router.delete("/workout/:id", authCheck, removeWorkout);

router.get("/workouts/search", authCheck, searchFilterWorkout);
router.get("/workouts/searchall", authCheck, searchFilterAllWorkout);

module.exports = router;
