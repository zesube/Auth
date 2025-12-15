const express = require("express");
const { authenticate, authorizeTeacher } = require("../middleware/auth");

const router = express.Router();

// Public
router.get("/", async (req, res) => {
  res.json(courses);
});

//  Protected (Teacher Only)
router.post("/", authenticate, authorizeTeacher, async (req, res) => {
  // create course
});

router.put("/:id", authenticate, authorizeTeacher, async (req, res) => {
  // update course
});

router.delete("/:id", authenticate, authorizeTeacher, async (req, res) => {
  // delete course
});

module.exports = router;


export default function Courses({ user }) {
  return (
    <div>
      <h2>Courses</h2>

      {user.role === "Teacher" && (
        <button>Add Course</button>
      )}

      {courses.map(course => (
        <div key={course.id}>
          <h3>{course.title}</h3>

          {user.role === "Teacher" && (
            <>
              <button>Edit</button>
              <button>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
