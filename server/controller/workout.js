const prisma = require("../config/db");

exports.getWorkout = async (req, res) => {
  try {
    const isLoggedIn = req.user && req.user.id;

    const listworkouts = await prisma.workout.findMany({
      where: isLoggedIn ? { userId: req.user.id } : undefined,
      orderBy: {
        createdAt: "desc",
      },
    });
    res.status(200).json({ listworkouts });
  } catch (err) {
    console.log(err);
  }
};

exports.readworkout = async (req, res) => {
  const { id } = req.params;
  try {
    const workout = await prisma.workout.findFirst({
      where: {
        id: Number(id),
        userId: req.user.id,
      },
    });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }
    res.json({ workout });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error reading workout" });
  }
};

exports.createWorkout = async (req, res) => {
  const { name, sets, reps, weight } = req.body;
  try {
    const newWorkout = await prisma.workout.create({
      data: {
        name,
        sets,
        reps,
        weight,
        userId: req.user.id,
      },
    });
    res.status(201).json(newWorkout);
  } catch (err) {
    console.log(err);
  }
};

exports.updateWorkout = async (req, res) => {
  const { id } = req.params;
  const { name, sets, reps, weight } = req.body;

  try {
    const update_Workout = await prisma.workout.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
        sets: Number(sets),
        reps: Number(reps),
        weight: Number(weight),
      },
    });
    res.json({ update_Workout });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update workout" });
  }
};

exports.removeWorkout = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.workout.delete({
      where: { id: Number(id) },
    });
    res.status(200).json({ message: "Workout deleted" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Error deleting workout" });
  }
};

exports.searchFilterWorkout = async (req, res) => {
  try {
    const { search, minSets, maxSets } = req.query;

    let whereCondition = {
      userId: req.user.id,
    };

    if (search) {
      whereCondition.name = {
        contains: search,
      };
    }

    if (minSets || maxSets) {
      whereCondition.sets = {};
      if (minSets) whereCondition.sets.gte = Number(minSets);
      if (maxSets) whereCondition.sets.lte = Number(maxSets);
    }

    const workouts = await prisma.workout.findMany({
      where: whereCondition,
    });

    res.status(200).json({ workouts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to search/filter workouts" });
  }
};

exports.searchFilterAllWorkout = async (req, res) => {
  try {
    const { search } = req.query;

    const workouts = await prisma.workout.findMany({
      where: {
        name: {
          contains: search,
        },
      },
    });

    res.status(200).json({ workouts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to search/filter workouts" });
  }
};
