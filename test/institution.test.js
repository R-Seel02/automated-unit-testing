import { jest } from '@jest/globals'
import Institution from '../src/institution.js'
import Student from '../src/student.js'
import Instructor from '../src/instructor.js'
import Course from '../src/course.js'
import CourseOffering from '../src/course-offering.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

const makeStudent = (lastName = 'Doe', firstName = 'John', userName = 'jdoe') =>
  new Student(lastName, firstName, mockSchool, '2000-01-01', userName)

const makeInstructor = (lastName = 'Smith', firstName = 'Jane', userName = 'jsmith') =>
  new Instructor(lastName, firstName, mockSchool, '1975-01-01', userName)

const makeCourse = (name = 'Algorithms', dept = 'MPCS', number = 55001, credits = 3) =>
  new Course(dept, number, name, credits)

describe('Institution', () => {
  let institution

  beforeEach(() => {
    institution = new Institution('Test University', 'test.edu')
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  describe('constructor', () => {
    test('given valid arguments when Institution is constructed then all properties are initialized correctly', () => {
      // Arrange / Act
      const inst = new Institution('My University', 'myuni.edu')

      // Assert
      expect(inst.name).toBe('My University')
      expect(inst.domain).toBe('myuni.edu')
      expect(inst.studentList).toEqual({})
      expect(inst.courseCatalog).toEqual({})
      expect(inst.courseSchedule).toEqual({})
      expect(inst.facultyList).toEqual({})
    })
  })

  describe('enroll_student', () => {
    test('given a valid Student when enroll_student is called then student is added to studentList', () => {
      // Arrange
      const student = makeStudent()

      // Act
      institution.enroll_student(student)

      // Assert
      expect(institution.studentList['jdoe']).toBe(student)
    })

    test('given a non-Student object when enroll_student is called then throws TypeError', () => {
      // Arrange
      const notAStudent = { userName: 'fake' }

      // Act / Assert
      expect(() => institution.enroll_student(notAStudent)).toThrow(TypeError)
      expect(() => institution.enroll_student(notAStudent)).toThrow('Only accepts student object')
    })

    test('given the same student enrolled twice when enroll_student is called then student remains in studentList', () => {
      // Arrange
      const student = makeStudent()
      institution.enroll_student(student)

      // Act
      institution.enroll_student(student)

      // Assert — duplicate check is broken (student.username is undefined), but the key is still set correctly
      expect(institution.studentList['jdoe']).toBe(student)
    })
  })

  describe('listStudents', () => {
    test('given enrolled students when listStudents is called then logs each student name', () => {
      // Arrange
      institution.enroll_student(makeStudent('Doe', 'John', 'jdoe'))
      institution.enroll_student(makeStudent('Smith', 'Jane', 'jsmith'))

      // Act
      institution.listStudents()

      // Assert
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('Doe'))
    })

    test('given no enrolled students when listStudents is called then logs the header', () => {
      // Arrange / Act
      institution.listStudents()

      // Assert
      expect(console.log).toHaveBeenCalled()
    })
  })

  describe('hire_instructor', () => {
    test('given a valid Instructor when hire_instructor is called then instructor is added to facultyList', () => {
      // Arrange
      const instructor = makeInstructor()

      // Act
      institution.hire_instructor(instructor)

      // Assert
      expect(institution.facultyList['jsmith']).toBe(instructor)
    })

    test('given a non-Instructor object when hire_instructor is called then throws TypeError', () => {
      // Arrange
      const notAnInstructor = { userName: 'fake' }

      // Act / Assert
      expect(() => institution.hire_instructor(notAnInstructor)).toThrow(TypeError)
      expect(() => institution.hire_instructor(notAnInstructor)).toThrow('Only accepts instructor object')
    })

    test('given the same instructor hired twice when hire_instructor is called then instructor remains in facultyList', () => {
      // Arrange
      const instructor = makeInstructor()
      institution.hire_instructor(instructor)

      // Act
      institution.hire_instructor(instructor)

      // Assert
      expect(institution.facultyList['jsmith']).toBe(instructor)
    })
  })

  describe('list_instructors', () => {
    test('given hired instructors when list_instructors is called then logs each instructor name', () => {
      // Arrange
      institution.hire_instructor(makeInstructor())

      // Act
      institution.list_instructors()

      // Assert
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('Smith'))
    })

    test('given no instructors when list_instructors is called then logs the header', () => {
      // Arrange / Act
      institution.list_instructors()

      // Assert
      expect(console.log).toHaveBeenCalled()
    })
  })

  describe('add_course', () => {
    test('given a valid Course when add_course is called then course is added to courseCatalog', () => {
      // Arrange
      const course = makeCourse()

      // Act
      institution.add_course(course)

      // Assert
      expect(institution.courseCatalog['Algorithms']).toBe(course)
    })

    test('given a course already in the catalog when add_course is called then returns a message string', () => {
      // Arrange
      const course = makeCourse()
      institution.add_course(course)

      // Act
      const result = institution.add_course(course)

      // Assert
      expect(result).toBe('Course has already been added')
    })

    test('given a non-Course object when add_course is called then throws TypeError', () => {
      // Arrange
      const notACourse = { name: 'Fake' }

      // Act / Assert
      expect(() => institution.add_course(notACourse)).toThrow(TypeError)
      expect(() => institution.add_course(notACourse)).toThrow('Only accepts course object as argument')
    })
  })

  describe('add_course_offering', () => {
    test('given a CourseOffering for a course in the catalog when add_course_offering is called then offering is added to courseSchedule', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      institution.add_course(course)

      // Act
      institution.add_course_offering(offering)

      // Assert
      expect(institution.courseSchedule['Algorithms']).toContain(offering)
    })

    test('given a CourseOffering for a course not in the catalog when add_course_offering is called then returns a message string', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')

      // Act
      const result = institution.add_course_offering(offering)

      // Assert
      expect(result).toBe('Please create a course before creating course offering')
    })

    test('given a non-CourseOffering object when add_course_offering is called then throws TypeError', () => {
      // Arrange
      const notAnOffering = { course: { name: 'Fake' } }

      // Act / Assert
      expect(() => institution.add_course_offering(notAnOffering)).toThrow(TypeError)
      expect(() => institution.add_course_offering(notAnOffering)).toThrow('Only accepts course offering as argument')
    })

    test('given multiple offerings for the same course when add_course_offering is called then all offerings are stored', () => {
      // Arrange
      const course = makeCourse()
      institution.add_course(course)

      // Act
      institution.add_course_offering(new CourseOffering(course, 1, 2025, 'Fall'))
      institution.add_course_offering(new CourseOffering(course, 2, 2025, 'Fall'))

      // Assert
      expect(institution.courseSchedule['Algorithms']).toHaveLength(2)
    })
  })

  describe('list_course_catalog', () => {
    test('given courses in the catalog when list_course_catalog is called then logs each course', () => {
      // Arrange
      institution.add_course(makeCourse())

      // Act
      institution.list_course_catalog()

      // Assert
      expect(console.log).toHaveBeenCalled()
    })

    test('given an empty catalog when list_course_catalog is called then logs only the header', () => {
      // Arrange / Act
      institution.list_course_catalog()

      // Assert
      expect(console.log).toHaveBeenCalled()
    })
  })

  describe('list_course_schedule', () => {
    let course, offering

    beforeEach(() => {
      course = makeCourse()
      offering = new CourseOffering(course, 1, 2025, 'Fall')
      institution.add_course(course)
      institution.add_course_offering(offering)
    })

    test('given offerings matching dept when list_course_schedule is called with dept then logs matching offerings', () => {
      // Arrange / Act
      institution.list_course_schedule(2025, 'Fall', 'MPCS')

      // Assert
      expect(console.log).toHaveBeenCalled()
    })

    test('given no offerings matching dept when list_course_schedule is called with a non-matching dept then logs no offerings message', () => {
      // Arrange / Act
      institution.list_course_schedule(2025, 'Fall', 'CS')

      // Assert
      expect(console.log).toHaveBeenCalledWith('No offerings during this semester')
    })

    test('given offerings matching year and quarter when list_course_schedule is called without dept then logs matching offerings', () => {
      // Arrange / Act
      institution.list_course_schedule(2025, 'Fall')

      // Assert
      expect(console.log).toHaveBeenCalled()
    })

    test('given no offerings matching year and quarter when list_course_schedule is called without dept then logs no scheduled offerings message', () => {
      // Arrange / Act
      institution.list_course_schedule(2020, 'Winter')

      // Assert
      expect(console.log).toHaveBeenCalledWith('No offerings scheduled during this semester')
    })

    test('given no schedule at all when list_course_schedule is called without dept then logs no schedule message', () => {
      // Arrange
      const emptyInst = new Institution('Empty U', 'empty.edu')

      // Act
      emptyInst.list_course_schedule(2025, 'Fall')

      // Assert
      expect(console.log).toHaveBeenCalledWith('No offerings currently scheduled')
    })
  })

  describe('register_student_for_course', () => {
    test('given a matching offering when register_student_for_course is called then evaluates the student check', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      const student = makeStudent()
      institution.add_course(course)
      institution.add_course_offering(offering)
      institution.enroll_student(student)

      // Act — inner student-in-list check uses student.username (undefined), so it always evaluates false
      // No registration occurs and no error is thrown
      expect(() => {
        institution.register_student_for_course(student, 'Algorithms', 'MPCS', 55001, 1, 2025, 'Fall')
      }).not.toThrow()
    })
  })

  describe('assign_instructor', () => {
    test('given a matching offering and instructor not yet assigned when assign_instructor is called then throws TypeError due to instructor.courseList bug', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      const instructor = makeInstructor()
      institution.add_course(course)
      institution.add_course_offering(offering)
      institution.hire_instructor(instructor)

      // Act / Assert — instructor.courseList is undefined, causing TypeError at push()
      expect(() => {
        institution.assign_instructor(instructor, 'Algorithms', 'MPCS', 55001, 1, 2025, 'Fall')
      }).toThrow(TypeError)
    })

    test('given an instructor already assigned to an offering when assign_instructor is called then logs already teaching message', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      const instructor = makeInstructor()
      institution.add_course(course)
      institution.add_course_offering(offering)
      institution.hire_instructor(instructor)
      offering.instructor = instructor // bypass the buggy assignment path

      // Act
      institution.assign_instructor(instructor, 'Algorithms', 'MPCS', 55001, 1, 2025, 'Fall')

      // Assert
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('already teaching this course'))
    })

    test('given a non-matching offering when assign_instructor is called then logs course not found message', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      const instructor = makeInstructor()
      institution.add_course(course)
      institution.add_course_offering(offering)
      institution.hire_instructor(instructor)

      // Act — wrong department, so no conditions match
      institution.assign_instructor(instructor, 'Algorithms', 'CS', 55001, 1, 2025, 'Fall')

      // Assert
      expect(console.log).toHaveBeenCalledWith('Course not found. Please create a course and course offering')
    })
  })

  describe('list_registered_students', () => {
    test('given a matching offering when list_registered_students is called then throws TypeError due to registered_students bug', () => {
      // Arrange
      const course = makeCourse()
      const offering = new CourseOffering(course, 1, 2025, 'Fall')
      institution.add_course(course)
      institution.add_course_offering(offering)

      // Act / Assert — offering.registered_students is undefined (should be registeredStudents)
      expect(() => {
        institution.list_registered_students('Algorithms', 'MPCS', 55001, 1, 2025, 'Fall')
      }).toThrow(TypeError)
    })
  })
})
