import './App.css'
import { useAppDispatch, useTypeSector } from './hooks'
import { fetchUserData } from './store/actionCreator/asyncUsers'
import { User, userSlice } from './store/reducers/userSlice'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Box, Button, TextField } from '@mui/material'
// import { useEffect } from 'react'

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Обязательное поле'),
  username: Yup.string().required('Обязательное поле'),
  email: Yup.string().email().required('Обязательное поле'),
  phone: Yup.string().required('Обязательное поле'),
  website: Yup.string(),
})

type FormTypes = {
  name: string,
  username: string,
  email: string,
  phone: string,
  website: string,
}

/**
 * 
 * @deprecated 
 * 
 * Говорит о том, что функция/метод/класс/переменная/свойство работает, но является устаревгим и не рекомендовано к использованию
 */
function App() {
  // const [userName, setUserName] = useState<string>('')

  const formik = useFormik<FormTypes>({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      username: '',
      website: ''
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(userSlice.actions.setUser({
        id: crypto.randomUUID(),
        ...values
      }))
      resetForm()
    }
  })

  const { error, loading, users } = useTypeSector(state => state.users)
  const dispatch = useAppDispatch()

  const fetchUsers = () => {
    dispatch(fetchUserData())
  }

  // const setUserData = () => {
  //   if (!userName.length) return

  //   const userData: User = {
  //     id: crypto.randomUUID(),
  //     name: userName
  //   }

  //   dispatch(userSlice.actions.setUser(userData))
  // }

  const getUser = async () => {
    try {
      const responce = await fetch('https://jsonplaceholder.typicode.com/users/1')

      if (!responce.ok) {
        throw new Error(responce.statusText)
      }

      const data: User = await responce.json()

      resetForm({
        values: {
          email: data.email || '',
          name: data.name,
          phone: data.phone || '',
          username: data.username || '',
          website: data.website || ''
        }
      })
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)

      }
    }
  }

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    handleReset,
    touched,
    resetForm,
    // setValues
  } = formik

  return (
    <Box>
      <Button onClick={getUser}>Request user</Button>
      <Box
        component={'form'}
        onSubmit={handleSubmit}
        onReset={handleReset}
        sx={{
          background: '#fff',
          padding: '8px',
          borderRadius: '8px',
          minWidth: '360px'
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gap: '6px'
          }}
        >
          <TextField
            size='small'
            label='name'
            name='name'
            value={values.name}
            onChange={handleChange}
            error={Boolean(errors.name) && Boolean(touched.name)}
            helperText={errors.name}
          />
          <TextField
            size='small'
            label='email'
            name='email'
            value={values.email}
            onChange={handleChange}
            error={Boolean(errors.email) && Boolean(touched.email)}
            helperText={errors.email}
          />
          <TextField
            size='small'
            label='phone'
            name='phone'
            value={values.phone}
            onChange={handleChange}
            error={Boolean(errors.phone) && Boolean(touched.phone)}
            helperText={errors.phone}
          />
          <TextField
            size='small'
            label='username'
            name='username'
            value={values.username}
            onChange={handleChange}
            error={Boolean(errors.username) && Boolean(touched.username)}
            helperText={errors.username}
          />
          <TextField
            size='small'
            label='website'
            name='website'
            value={values.website}
            onChange={handleChange}
            error={Boolean(errors.website) && Boolean(touched.website)}
            helperText={errors.website}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          <Button
            variant='outlined'
            fullWidth color='success'
            type='submit'
            disabled={!formik.dirty}
          >Add user</Button>
          <Button variant='outlined' fullWidth color='warning' type='reset'>Reset</Button>
        </Box>
      </Box>
      <button
        disabled={loading}
        onClick={fetchUsers}
      >Fetch Users</button>
      {error && <p>{error}</p>}
      {Boolean(users.length) &&
        users.map(user => <p key={user.id.toString()}>{user.name}</p>)
      }
    </Box>
  )
}

export default App
