import {useEffect, useState} from 'react'
import Filter from "./components/Filter.jsx";
import NewPersonForm from "./components/NewPersonForm.jsx";
import PersonsList from "./components/PersonsList.jsx";
import personsService from './services/persons.js'
import Notification from "./components/Notification.jsx";

const ERROR_DURATION = 5000;

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filters, setFilters] = useState('')
  const [filteredPersons, setFilteredPersons] = useState([...persons])
  const [notification, setNotification] = useState(null)
  const [notificationType, setNotificationType] = useState('notification') // notification | error

  useEffect(() => {
    personsService
      .getAll()
      .then((res) => {
        setPersons(res)
      })
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault()
    const existingPerson = persons.find(person => person.name.toLowerCase() === newName.toLowerCase())
    if (existingPerson) {
      if (confirm(`${existingPerson.name} is already added to phonebook, replace the old number with a new one?`)) {
        handleUpdatePhone(existingPerson)
      }
      return
    }
    if (!newName.length || !newNumber.length) {
      alert("Name and phone number are required")
      return
    }

    const newPerson = {
      name: newName,
      number: newNumber,
    }

    personsService
      .create(newPerson)
      .then((returned) => {
        setPersons((prev) => [...prev, returned])
        clearFormValues()
        setNotification(`Person ${returned.name} has been created successfully`)
        setNotificationType('notification')
        setTimeout(() => {
          setNotification(null)
        }, ERROR_DURATION)
      })
      .catch((error) => {
        console.log('Error creating person:', error)
        setNotification(`Error creating person: ${error.response.data.error}`)
        setNotificationType('error')
        setTimeout(() => {
          setNotification(null)
        }, ERROR_DURATION)
      })
  }

  const handleRemove = (personId) => {
    const person = persons.find(person => person.id === personId)
    if (confirm(`Delete ${person.name}?`)) {
      personsService
        .remove(person.id)
        .then((removedPerson) => {
          console.log(removedPerson)
          setPersons((prev) => prev.filter(person => removedPerson.id !== person.id))
          setNotification(`Person ${removedPerson.name} has been removed successfully`)
          setNotificationType('notification')
          setTimeout(() => {
            setNotification(null)
          }, ERROR_DURATION)
        })
        .catch((error) => {
          console.log('Error removing person:', error)
          setNotification(`Information of ${person.name} has already been removed from server`)
          setNotificationType('error')
          setTimeout(() => {
            setNotification(null)
          }, ERROR_DURATION)
        })
    }
  }

  const handleUpdatePhone = (person) => {
    const {name, id} = person;
    const changedPerson = { name, id, number: newNumber }

    personsService
      .update(id, changedPerson)
      .then((updatedPerson) => {
        setPersons(persons.map((person) => person.id === updatedPerson.id ? updatedPerson : person))
        clearFormValues()
        setNotification(`Phone of ${person.name} has been updated successfully`)
        setNotificationType('notification')
        setTimeout(() => {
          setNotification(null)
        }, ERROR_DURATION)
      })
      .catch((error) => {
        console.log('Error updating person:', error)
        setNotification(`Error updating person: ${error.response.data.error}`)
        setNotificationType('error')
        setTimeout(() => {
          setNotification(null)
        }, ERROR_DURATION)
      })
  }

  const clearFormValues = () => {
    setNewName('')
    setNewNumber('')
  }

  useEffect(() => {
    setFilteredPersons(
      persons.filter((person) => person.name.toLowerCase().includes(filters.toLowerCase()))
    )
  }, [filters, persons]);

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification} type={notificationType} />
      <Filter
        filters={filters}
        onSetFilters={setFilters}
      />
      <h2>add a new</h2>
      <NewPersonForm
        onSubmit={handleSubmit}
        newName={newName}
        newNumber={newNumber}
        setNewName={setNewName}
        setNewNumber={setNewNumber}
      />
      <h2>Numbers</h2>
      <PersonsList
        persons={filters.length > 0 ? filteredPersons : persons}
        onRemove={handleRemove}
      />
    </div>
  )
}

export default App