CREATE DATABASE StudentDB;
GO

USE StudentDB;
GO

CREATE TABLE Students
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL,
    Department VARCHAR(100) NOT NULL
);
GO
-- select * from Students
CREATE PROCEDURE sp_GetStudents
AS
BEGIN
    SELECT Id, Name, Email, Department
    FROM Students;
END;
GO


CREATE PROCEDURE sp_InsertStudent
    @Name VARCHAR(100),
    @Email VARCHAR(100),
    @Department VARCHAR(100)
AS
BEGIN
    INSERT INTO Students(Name, Email, Department)
    VALUES(@Name, @Email, @Department);

    SELECT CAST(SCOPE_IDENTITY() AS INT);
END;
GO


CREATE PROCEDURE sp_UpdateStudent
    @Id INT,
    @Name VARCHAR(100),
    @Email VARCHAR(100),
    @Department VARCHAR(100)
AS
BEGIN
    UPDATE Students
    SET Name = @Name,
        Email = @Email,
        Department = @Department
    WHERE Id = @Id;

    SELECT @@ROWCOUNT;
END;
GO




CREATE PROCEDURE sp_DeleteStudent
    @Id INT
AS
BEGIN
    DELETE FROM Students
    WHERE Id = @Id;

    SELECT @@ROWCOUNT;
END;
GO


