using StudentService.Models;

namespace StudentService.Interfaces
{
    public interface IStudentRepository
    {
        Task<List<Student>> GetStudents();

        Task<int> AddStudent(Student student);

        Task<bool> UpdateStudent(Student student);

        Task<bool> DeleteStudent(int id);
    }
}