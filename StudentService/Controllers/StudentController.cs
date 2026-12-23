using Microsoft.AspNetCore.Mvc;
using StudentService.Models;
using StudentServiceAlias = StudentService.Services.StudentService;

namespace StudentService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentController : ControllerBase
    {
        private readonly StudentServiceAlias _service;
        private readonly ILogger<StudentController> _logger;

        public StudentController(StudentServiceAlias service, ILogger<StudentController> logger)
        {
            _service = service;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            try
            {
                var students = await _service.GetStudents();
                return Ok(students);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving students");
                return StatusCode(500, new { message = "An error occurred while retrieving students" });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Post(Student student)
        {
            try
            {
                int id = await _service.AddStudent(student);
                return Ok(new { Id = id, Message = "Student added successfully" });
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Validation error while adding student");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding student");
                return StatusCode(500, new { message = "An error occurred while adding the student" });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, Student student)
        {
            try
            {
                student.Id = id;

                bool result = await _service.UpdateStudent(student);

                if (!result)
                    return NotFound(new { message = "Student not found" });

                return Ok(new { message = "Student updated successfully" });
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Validation error while updating student");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating student");
                return StatusCode(500, new { message = "An error occurred while updating the student" });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                bool result = await _service.DeleteStudent(id);

                if (!result)
                    return NotFound(new { message = "Student not found" });

                return Ok(new { message = "Student deleted successfully" });
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Validation error while deleting student");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting student");
                return StatusCode(500, new { message = "An error occurred while deleting the student" });
            }
        }
    }
}