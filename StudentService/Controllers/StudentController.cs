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

        public StudentController(StudentServiceAlias service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            return Ok(await _service.GetStudents());
        }

        [HttpPost]
        public async Task<IActionResult> Post(Student student)
        {
            int id = await _service.AddStudent(student);

            return Ok(new { Id = id, Message = "Student added successfully" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, Student student)
        {
            student.Id = id;

            bool result = await _service.UpdateStudent(student);

            if (!result)
                return NotFound("Student not found");

            return Ok("Student updated successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            bool result = await _service.DeleteStudent(id);

            if (!result)
                return NotFound("Student not found");

            return Ok("Student deleted successfully");
        }
    }
}