import CourseOffering from '../src/course-offering.js'
import Student from '../src/student.js'
import Instructor from '../src/instructor.js'
import Course from '../src/course.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

const makeCourse = () => new Course('MPCS', 55001, 'Algorithms', 3)
const makeStudent = (userName = 'jdoe') =>
  new Student('Doe', 'John', mockSchool, '2000-01-01', userName)

describe('CourseOffering', () => {
  describe('constructor', () => {
    test('given valid arguments when CourseOffering is constructed then all properties are initialized correctly', () => {
      // Arrange
      const course = makeCourse()

      // Act
      const offering = new CourseOffering(course, 1, 2025, 'Fall')

      // Assert
      expect(offering.course).toBe(course)
      expect(offering.sectionNumber).toBe(1)
      expect(offering.year).toBe(2025)
      expect(offering.quarter).toBe('Fall')
      expect(offering.instructor).toBeNull()
      expect(offering.registeredStudents).toEqual([])
      expect(offering.grades).toEqual({})
    })
  })

  describe('register_students', () => {
    test('given a list of students when register_students is called then students are added to registeredStudents and their courseList', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student1 = makeStudent('jdoe')
      const student2 = makeStudent('jsmith')

      // Act
      offering.register_students([student1, student2])

      // Assert
      expect(offering.registeredStudents).toContain(student1)
      expect(offering.registeredStudents).toContain(student2)
      expect(student1.courseList).toContain(offering)
      expect(student2.courseList).toContain(offering)
    })

    test('given a single student when register_students is called then that student is registered', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent()

      // Act
      offering.register_students([student])

      // Assert
      expect(offering.registeredStudents).toHaveLength(1)
      expect(offering.registeredStudents[0]).toBe(student)
    })
  })

  describe('get_students', () => {
    test('given a course offering with registered students when get_students is called then returns the list of registered students', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Spring')
      const student = makeStudent()
      offering.register_students([student])

      // Act
      const result = offering.get_students()

      // Assert
      expect(result).toContain(student)
      expect(result).toHaveLength(1)
    })

    test('given a course offering with no students when get_students is called then returns an empty array', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')

      // Act
      const result = offering.get_students()

      // Assert
      expect(result).toEqual([])
    })
  })

  describe('submit_grade', () => {
    test('given a valid Student and a valid grade when submit_grade is called then grade is stored in grades and transcript', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent('jdoe')

      // Act
      offering.submit_grade(student, 'A')

      // Assert
      expect(offering.grades['jdoe']).toBe('A')
      expect(student.transcript[offering.toString()]).toBe('A')
    })

    test('given a valid Student and a valid grade of B+ when submit_grade is called then B+ is stored correctly', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent('jdoe')

      // Act
      offering.submit_grade(student, 'B+')

      // Assert
      expect(offering.grades['jdoe']).toBe('B+')
    })

    test('given a non-Student object when submit_grade is called then returns an error message', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const notAStudent = { userName: 'fake' }

      // Act
      const result = offering.submit_grade(notAStudent, 'A')

      // Assert
      expect(result).toBe('Please enter a valid grade')
    })

    test('given a valid Student and an invalid grade when submit_grade is called then returns an error message', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent()

      // Act
      const result = offering.submit_grade(student, 'Z')

      // Assert
      expect(result).toBe('Please enter a valid grade')
    })
  })

  describe('get_grade', () => {
    test('given a Student when get_grade is called then returns the grade for that student', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent('jdoe')
      offering.submit_grade(student, 'A-')

      // Act
      const result = offering.get_grade(student)

      // Assert
      expect(result).toBe('A-')
    })

    test('given a username string when get_grade is called then returns the grade for that username', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      const student = makeStudent('jdoe')
      offering.submit_grade(student, 'B')

      // Act
      const result = offering.get_grade('jdoe')

      // Assert
      expect(result).toBe('B')
    })
  })

  describe('toString', () => {
    test('given a course offering with no instructor when toString is called then returns a string without instructor name', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')

      // Act
      const result = offering.toString()

      // Assert
      expect(result).toContain('Algorithms')
      expect(result).toContain('MPCS')
      expect(result).toContain('55001')
      expect(result).toContain('Fall')
      expect(result).toContain('2025')
    })

    test('given a course offering with an assigned instructor when toString is called then returns a string including the instructor name', () => {
      // Arrange
      const offering = new CourseOffering(makeCourse(), 1, 2025, 'Fall')
      offering.instructor = new Instructor('Smith', 'Jane', mockSchool, '1975-01-01', 'jsmith')

      // Act
      const result = offering.toString()

      // Assert
      expect(result).toContain('Jane Smith')
    })
  })
})
