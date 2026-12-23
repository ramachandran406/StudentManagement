using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using StudentService.Interfaces;
using StudentService.Models;
using System.Data;

namespace StudentService.Repositories
{
    public class StudentRepository : IStudentRepository
    {
        private readonly IConfiguration _configuration;

        public StudentRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private SqlConnection GetConnection()
        {
            return new SqlConnection(
                _configuration.GetConnectionString("DefaultConnection"));
        }

        // GET
        public async Task<List<Student>> GetStudents()
        {
            var students = new List<Student>();

            using var connection = GetConnection();

            using var command = new SqlCommand("sp_GetStudents", connection);

            command.CommandType = CommandType.StoredProcedure;

            await connection.OpenAsync();

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                students.Add(new Student
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    Email = reader["Email"].ToString()!,
                    Department = reader["Department"].ToString()!
                });
            }

            return students;
        }

        // INSERT
        public async Task<int> AddStudent(Student student)
        {
            using var connection = GetConnection();

            using var command = new SqlCommand("sp_InsertStudent", connection);

            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@Name", SqlDbType.VarChar, 100).Value = student.Name;
            command.Parameters.Add("@Email", SqlDbType.VarChar, 100).Value = student.Email;
            command.Parameters.Add("@Department", SqlDbType.VarChar, 100).Value = student.Department;

            await connection.OpenAsync();

            var result = await command.ExecuteScalarAsync();

            return Convert.ToInt32(result);
        }

        // UPDATE
        public async Task<bool> UpdateStudent(Student student)
        {
            using var connection = GetConnection();

            using var command = new SqlCommand("sp_UpdateStudent", connection);

            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@Id", SqlDbType.Int).Value = student.Id;
            command.Parameters.Add("@Name", SqlDbType.VarChar, 100).Value = student.Name;
            command.Parameters.Add("@Email", SqlDbType.VarChar, 100).Value = student.Email;
            command.Parameters.Add("@Department", SqlDbType.VarChar, 100).Value = student.Department;

            await connection.OpenAsync();

            int rows = Convert.ToInt32(await command.ExecuteScalarAsync());

            return rows > 0;
        }

        // DELETE
        public async Task<bool> DeleteStudent(int id)
        {
            using var connection = GetConnection();

            using var command = new SqlCommand("sp_DeleteStudent", connection);

            command.CommandType = CommandType.StoredProcedure;

            command.Parameters.Add("@Id", SqlDbType.Int).Value = id;

            await connection.OpenAsync();

            int rows = Convert.ToInt32(await command.ExecuteScalarAsync());

            return rows > 0;
        }
    }
}