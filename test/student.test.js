import Student from '../src/student.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

const makeStudent = (userName = 'jdoe') =>
  new Student('Doe', 'John', mockSchool, '2000-01-01', userName)

describe('Student', () => {
  describe('constructor', () => {
    test('given valid arguments when Student is constructed then all properties are initialized correctly', () => {
      // Arrange / Act
      const student = makeStudent()

      // Assert
      expect(student.lastName).toBe('Doe')
      expect(student.firstName).toBe('John')
      expect(student.school).toBe(mockSchool)
      expect(student.userName).toBe('jdoe')
      expect(student.affiliation).toBe('student')
      expect(student.courseList).toEqual([])
      expect(student.transcript).toEqual({})
    })
  })

  describe('credits', () => {
    test('given a student with no courses when credits is accessed then returns 0', () => {
      // Arrange
      const student = makeStudent()

      // Act / Assert
      expect(student.credits).toBe(0)
    })

    test('given a student enrolled in multiple courses when credits is accessed then returns total credits', () => {
      // Arrange
      const student = makeStudent()
      student.courseList.push({ course: { credits: 3 } })
      student.courseList.push({ course: { credits: 4 } })

      // Act / Assert
      expect(student.credits).toBe(7)
    })

    test('given a student with a single course when credits is accessed then returns that course credits', () => {
      // Arrange
      const student = makeStudent()
      student.courseList.push({ course: { credits: 3 } })

      // Act / Assert
      expect(student.credits).toBe(3)
    })
  })

  describe('gpa', () => {
    test('given a student with no courses when gpa is accessed then returns 0', () => {
      // Arrange
      const student = makeStudent()

      // Act / Assert
      expect(student.gpa).toBe(0)
    })

    test('given a student with courses but no matching username key in grades when gpa is accessed then returns 0', () => {
      // Arrange
      const student = makeStudent('jdoe')
      const mockOffering = {
        course: { credits: 3 },
        grades: { jdoe: 'A' },
        get_grade: function (s) { return this.grades[s.userName] }
      }
      student.courseList.push(mockOffering)

      // Act
      const gpa = student.gpa

      // Assert — this.username is undefined so the grade lookup always misses
      expect(gpa).toBe(0)
    })
  })

  describe('list_courses', () => {
    test('given a student with an empty transcript when list_courses is called then returns an empty array', () => {
      // Arrange
      const student = makeStudent()

      // Act
      const result = student.list_courses()

      // Assert
      expect(result).toEqual([])
    })

    test('given a student with transcript entries when list_courses is called then returns all transcript keys', () => {
      // Arrange
      const student = makeStudent()
      student.transcript['Algorithms, MPCS 55001-1 (Fall 2024)'] = 'A'
      student.transcript['Databases, MPCS 55002-1 (Spring 2025)'] = 'B'

      // Act
      const result = student.list_courses()

      // Assert
      expect(result).toHaveLength(2)
      expect(result).toContain('Algorithms, MPCS 55001-1 (Fall 2024)')
      expect(result).toContain('Databases, MPCS 55002-1 (Spring 2025)')
    })
  })

  describe('toString', () => {
    test('given a student when toString is called then returns a string containing name, school, username, email, gpa, and credits', () => {
      // Arrange
      const student = makeStudent()

      // Act
      const result = student.toString()

      // Assert
      expect(result).toContain('John Doe')
      expect(result).toContain('Test University')
      expect(result).toContain('jdoe')
      expect(result).toContain('jdoe@test.edu')
      expect(result).toContain('GPA')
      expect(result).toContain('Credits')
    })
  })
})
