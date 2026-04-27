import Instructor from '../src/instructor.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

const makeInstructor = () =>
  new Instructor('Smith', 'Jane', mockSchool, '1975-06-01', 'jsmith')

const makeOffering = (year, quarter, label) => ({
  year,
  quarter,
  toString: () => label
})

describe('Instructor', () => {
  describe('constructor', () => {
    test('given valid arguments when Instructor is constructed then all properties are initialized correctly', () => {
      // Arrange / Act
      const instructor = makeInstructor()

      // Assert
      expect(instructor.lastName).toBe('Smith')
      expect(instructor.firstName).toBe('Jane')
      expect(instructor.school).toBe(mockSchool)
      expect(instructor.userName).toBe('jsmith')
      expect(instructor.affiliation).toBe('instructor')
      expect(instructor.course_list).toEqual([])
    })
  })

  describe('list_courses', () => {
    test('given an instructor with no courses when list_courses is called with no arguments then returns an empty array', () => {
      // Arrange
      const instructor = makeInstructor()

      // Act
      const result = instructor.list_courses()

      // Assert
      expect(result).toEqual([])
    })

    test('given an instructor with courses when list_courses is called with no arguments then returns all course strings', () => {
      // Arrange
      const instructor = makeInstructor()
      instructor.course_list.push(makeOffering(2024, 'Fall', 'CS 101 Fall 2024'))
      instructor.course_list.push(makeOffering(2025, 'Spring', 'CS 102 Spring 2025'))

      // Act
      const result = instructor.list_courses()

      // Assert
      expect(result).toHaveLength(2)
      expect(result).toContain('CS 101 Fall 2024')
      expect(result).toContain('CS 102 Spring 2025')
    })

    test('given an instructor with courses when list_courses is called with a year then returns only courses matching that year', () => {
      // Arrange
      const instructor = makeInstructor()
      instructor.course_list.push(makeOffering(2024, 'Fall', 'CS 101 Fall 2024'))
      instructor.course_list.push(makeOffering(2025, 'Spring', 'CS 102 Spring 2025'))

      // Act
      const result = instructor.list_courses(2024)

      // Assert
      expect(result).toHaveLength(1)
      expect(result[0]).toBe('CS 101 Fall 2024')
    })

    test('given an instructor with courses when list_courses is called with a quarter then returns only courses matching that quarter', () => {
      // Arrange
      const instructor = makeInstructor()
      instructor.course_list.push(makeOffering(2024, 'Fall', 'CS 101 Fall 2024'))
      instructor.course_list.push(makeOffering(2025, 'Spring', 'CS 102 Spring 2025'))

      // Act
      const result = instructor.list_courses(null, 'Fall')

      // Assert
      expect(result).toHaveLength(1)
      expect(result[0]).toBe('CS 101 Fall 2024')
    })

    test('given an instructor with courses when list_courses is called with year and quarter then returns only courses matching both', () => {
      // Arrange
      const instructor = makeInstructor()
      instructor.course_list.push(makeOffering(2024, 'Fall', 'CS 101 Fall 2024'))
      instructor.course_list.push(makeOffering(2024, 'Spring', 'CS 102 Spring 2024'))
      instructor.course_list.push(makeOffering(2025, 'Fall', 'CS 103 Fall 2025'))

      // Act
      const result = instructor.list_courses(2024, 'Fall')

      // Assert
      expect(result).toHaveLength(1)
      expect(result[0]).toBe('CS 101 Fall 2024')
    })

    test('given an instructor with no courses matching the year filter when list_courses is called with year then returns empty array', () => {
      // Arrange
      const instructor = makeInstructor()
      instructor.course_list.push(makeOffering(2024, 'Fall', 'CS 101 Fall 2024'))

      // Act
      const result = instructor.list_courses(2099)

      // Assert
      expect(result).toEqual([])
    })
  })

  describe('toString', () => {
    test('given an instructor when toString is called then returns a string containing name, school, and username', () => {
      // Arrange
      const instructor = makeInstructor()

      // Act
      const result = instructor.toString()

      // Assert
      expect(result).toContain('Jane Smith')
      expect(result).toContain('Test University')
      expect(result).toContain('jsmith')
    })
  })
})
