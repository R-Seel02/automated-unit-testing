import Person from '../src/person.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

describe('Person', () => {
  describe('constructor', () => {
    test('given valid arguments when Person is constructed then all properties are set correctly', () => {
      // Arrange / Act
      const person = new Person('Doe', 'John', mockSchool, '1990-01-15', 'jdoe', 'student')

      // Assert
      expect(person.lastName).toBe('Doe')
      expect(person.firstName).toBe('John')
      expect(person.school).toBe(mockSchool)
      expect(person.userName).toBe('jdoe')
      expect(person.affiliation).toBe('student')
    })

    test('given a date string when Person is constructed then dateOfBirth is stored as a Date object', () => {
      // Arrange / Act
      const person = new Person('Doe', 'John', mockSchool, '1990-01-15', 'jdoe', 'student')

      // Assert
      expect(person.dateOfBirth).toBeInstanceOf(Date)
    })
  })

  describe('email', () => {
    test('given a person with a school domain when email is accessed then returns username@domain', () => {
      // Arrange
      const person = new Person('Doe', 'John', mockSchool, '1990-01-15', 'jdoe', 'student')

      // Act
      const email = person.email

      // Assert
      expect(email).toBe('jdoe@test.edu')
    })
  })

  describe('toString', () => {
    test('given a person when toString is called then returns a string containing name, school, username, and affiliation', () => {
      // Arrange
      const person = new Person('Doe', 'John', mockSchool, '1990-01-15', 'jdoe', 'student')

      // Act
      const result = person.toString()

      // Assert
      expect(result).toContain('John Doe')
      expect(result).toContain('Test University')
      expect(result).toContain('jdoe')
      expect(result).toContain('student')
    })
  })
})
