import MessageBoard from '../src/message-board.js'
import Student from '../src/student.js'
import Course from '../src/course.js'
import CourseOffering from '../src/course-offering.js'

const mockSchool = { name: 'Test University', domain: 'test.edu' }

const makeOffering = () => {
  const course = new Course('MPCS', 55001, 'Algorithms', 3)
  return new CourseOffering(course, 1, 2025, 'Fall')
}

const makeStudent = (userName = 'jdoe') =>
  new Student('Doe', 'John', mockSchool, '2000-01-01', userName)

describe('MessageBoard', () => {
  describe('post', () => {
    test('given a contributor and a message when post is called then the message is displayed on the board', () => {
      // Arrange
      const offering = makeOffering()
      const board = new MessageBoard(offering)
      const student = makeStudent('jdoe')

      // Act
      board.post(student, 'When is the midterm?')

      // Assert
      expect(board.display()).toContain('When is the midterm?')
      expect(board.display()).toContain('jdoe')
    })
  })
})
