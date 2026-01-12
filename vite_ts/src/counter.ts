export function setupCounter(element: HTMLButtonElement) {
  let counter = 0
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}

/**
 * boolean
 * string
 * undefined
 * number
 * null*
 * object
 * Symbol
 * bigInt
 * 
 * any
 * unknown
 */

// type MyType = number | 'true' | 'false' | 'suspend'

// interface TestObject {
//   a: number,
//   b: MyType
// }


// const a: TestObject = {
//   a: 1,
//   b: 2
// }


// type Transaction = {
//   createDate: string
//   device_id: number
//   device_type: number
//   parking_id: number
//   transactionId: number
//   transaction_object?: null
//   transaction_uid: string
//   type: 'transaction'
// }

// type wsLpr = {
//   type: 'lpr'
//   lpr_id: number
//   lpr_number: string
//   parking_id: number
//   device_id: number
//   transaction_uid: string
//   action_uid: string
//   lpr_object: null
// }

// type wsImage = {
//   type: 'image'
//   image_id: number
//   parking_id: number
//   transaction_uid: string
//   action_uid: string
//   actionId: number
//   transactionId: number
// }

// const b: Transaction | wsLpr | wsImage = {
//   type: 'transaction',
//   createDate: '',
//   device_id: 342,
//   device_type: 23,
//   parking_id: 234,
//   transaction_uid: '',
//   transactionId: 3243
// }

interface Filter {
  dateFrom?: string,
  dateTo?: string,
  userId: number,
  userImage?: string
}

const requestUser = (filter: Filter) => {
  console.log(filter)
}

requestUser({
  userId: 234
})

const summ = (a: number, b: number): number => {
  if (a % 2 === 0 || b % 2 !== 0) {
    return a + b
  } else if (a % 2 === 0 || b % 2 === 0) {
    return a * b
  } else {
    return a - b
  }
}

console.log(summ(1, 2))

type Todo = {
  userId: number,
  id: number,
  title: string,
  completed: boolean
}

const getTodos = async (): Promise<Todo[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos')

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  const data: Array<Todo> = await response.json()
  return data
}

const getData = async () => {
  try {
    const data = await getTodos()

    data.forEach(todo => {
      if (todo.id % 2 === 0) {
        console.log(todo)
      }
    })
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message)
    }
  }
}

getData()

enum Day {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday
}

enum Status {
  Pending = 'PENDING',
  Approved = 'APPROVED',
  Rejected = 'REJECTED'
}

const today: Day = Day.Saturday

console.log(today)

const status: Status = Status.Pending

console.log(status)

const day = new Date().getDay()

console.log(Day[day - 1])
console.log(Status)

class Test {
  private prop1 = 1
  protected prop2 = 2
  public prop3 = 3

  private test1() {
    return this.prop1
  }

  protected test2() {
    return this.test1() + this.prop2
  }

  public test3() {
    return this.prop3
  }
}

class Test2 extends Test {
  constructor() {
    super()
  }
  public test4() {
    return this.test2() + this.prop2
  }
}

const test = new Test()
const test2 = new Test2()

console.log(test2.test4())
console.log(test);

