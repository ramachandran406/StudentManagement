using StudentService.Interfaces;
using StudentService.Models;

namespace StudentService.Services
{
    public class StudentService
    {
        private readonly IStudentRepository _repository;

        public StudentService(IStudentRepository repository)
        {
            _repository = repository;
        }

        public Task<List<Student>> GetStudents()
        {
            return _repository.GetStudents();
        }

        public Task<int> AddStudent(Student student)
        {
            return _repository.AddStudent(student);
        }

        public Task<bool> UpdateStudent(Student student)
        {
            return _repository.UpdateStudent(student);
        }

        public Task<bool> DeleteStudent(int id)
        {
            return _repository.DeleteStudent(id);
        }
    }
}