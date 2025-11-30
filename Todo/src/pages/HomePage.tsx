
import Navbar from '../components/Navbar'
import SlidingForm from '../components/SlidingForm'
import TodoLayout from '../components/TodoLayout'
import { useAppSelector } from '../hooks/redux-custom-hook'

const HomePage = () => {
  const {openedForm} = useAppSelector((state) => state.form)
  return (
<div className="h-screen flex flex-col backdrop-blur-md ">
    {/* <Navbar/> */}
    <TodoLayout/>

 <SlidingForm isOpen={openedForm == 'TodoForm'} />
    </div>
  )
}

export default HomePage