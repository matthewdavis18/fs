import { useState } from 'react'

const Statistics = (props) => {

  const { good, neutral, bad } = props
  const total = good + neutral + bad
  const average = total === 0 ? 0 : (good - bad) / total
  const percentage = total === 0 ? 0 : (good / total) * 100
  if (total === 0) {
    return (
      <div>
        <p>No feedback given</p>
      </div>
    )
  }
  return (
      <table>
      <tbody>
      <StatisticLine  text="good" value={good} />
      <StatisticLine  text="neutral" value={neutral} />
      <StatisticLine  text="bad" value={bad} />
      <StatisticLine  text="all" value={total} />
      <StatisticLine  text="percentage" value={percentage} />
      <StatisticLine  text="average" value={average} />
      </tbody>
      </table>
    
  )
}

const Button = ({ onClick, text }) => (
  <button onClick={onClick}>{text}</button>
)

const StatisticLine = (props) => (
  <tr>
    <td>{props.text}</td>
    <td>{props.value}</td>
  </tr>
) 

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <Button onClick={() => setGood(good + 1)} text="good" />
  
      <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
   
      <Button onClick={() => setBad(bad + 1)} text="bad" />

      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App