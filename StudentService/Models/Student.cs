using System;
using System.Collections.Generic;
using System.Text;

namespace StudentService.Models
{
    public class Student
    {
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string Email { get; set; }

        public required string Department { get; set; }
    }
}
