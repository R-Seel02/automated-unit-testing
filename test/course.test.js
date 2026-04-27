import Course from '../src/course.js'

describe('Course', () => {
  describe('constructor', () => {
    test('given valid arguments when Course is constructed then all properties are set correctly', () => {
      // Arrange / Act
      const course = new Course('MPCS', 55001, 'Algorithms', 3)

      // Assert
      expect(course.department).toBe('MPCS')
      expect(course.number).toBe(55001)
      expect(course.name).toBe('Algorithms')
      expect(course.credits).toBe(3)
    })
  })

  describe('toString', () => {
    test('given a course when toString is called then returns a formatted string with name, department, number, and credits', () => {
      // Arrange
      const course = new Course('MPCS', 55001, 'Algorithms', 3)

      // Act
      const result = course.toString()

      // Assert
      expect(result).toBe('Algorithms, MPCS 55001 (3 credits)')
    })

    test('given a course with different values when toString is called then returns correctly formatted string', () => {
      // Arrange
      const course = new Course('CS', 101, 'Intro to CS', 4)

      // Act
      const result = course.toString()

      // Assert
      expect(result).toBe('Intro to CS, CS 101 (4 credits)')
    })
  })
})
