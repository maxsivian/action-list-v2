import styles from "./Home.module.css"
import TaskInputContainer from './TaskInputContainer'
import TasksDisplayContainer from './TasksDisplayContainer'
import UpdateTaskPopUp from './UpdateTaskPopUp'

import { useEffect } from "react"
import { setRouteLoading } from "../redux/routeSlice"
import { useDispatch } from "react-redux"


const Home = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setRouteLoading(false))
    }, [dispatch])

    return (
        <div className={styles.home}>
            <div className={styles.taskInputContainer}>
                <TaskInputContainer />
            </div>
            <div className={styles.tasksDisplayContainer}>
                <TasksDisplayContainer />
            </div>
            {/* <ToTopButton /> */}
            <UpdateTaskPopUp />
        </div>
    )
}

export default Home