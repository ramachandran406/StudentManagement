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

        private void ValidateStudent(Student student)
        {
            if (student == null)
                throw new ArgumentNullException(nameof(student), "Student cannot be null");

            if (string.IsNullOrWhiteSpace(student.Name))
                throw new ArgumentException("Student name is required", nameof(student.Name));

            if (string.IsNullOrWhiteSpace(student.Email))
                throw new ArgumentException("Email is required", nameof(student.Email));

            if (string.IsNullOrWhiteSpace(student.Department))
                throw new ArgumentException("Department is required", nameof(student.Department));

            if (!IsValidEmail(student.Email))
                throw new ArgumentException("Invalid email format", nameof(student.Email));
        }

        private bool IsValidEmail(string email)
        {
            try
            {
                var addr = new System.Net.Mail.MailAddress(email);
                return addr.Address == email;
            }
            catch
            {
                return false;
            }
        }

        public Task<List<Student>> GetStudents()
        {
            return _repository.GetStudents();
        }

        public Task<int> AddStudent(Student student)
        {
            ValidateStudent(student);
            return _repository.AddStudent(student);
        }

        public Task<bool> UpdateStudent(Student student)
        {
            ValidateStudent(student);
            if (student.Id <= 0)
                throw new ArgumentException("Student ID must be greater than 0", nameof(student.Id));

            return _repository.UpdateStudent(student);
        }

        public Task<bool> DeleteStudent(int id)
        {
            if (id <= 0)
                throw new ArgumentException("Student ID must be greater than 0", nameof(id));

            return _repository.DeleteStudent(id);
        }
    }
}