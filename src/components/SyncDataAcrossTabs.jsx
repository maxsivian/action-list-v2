import { useEffect } from "react"
import { syncDataTabsPendingTasks } from "../redux/tasksSlice"
import { syncDataTabsCompletedTasks } from "../redux/tasksSlice"
import { useDispatch } from "react-redux"


const SyncDataAcrossTabs = () => {
    const dispatch = useDispatch();

    useEffect(() => {

        // const sync = (e) => {
        //     window.location.reload()
        // }

        const sync = (e) => {
            if (e.key === "pending-tasks-v2") {
                try {
                    const updatedValues = JSON.parse(e.newValue || "[]")
                    dispatch(syncDataTabsPendingTasks(updatedValues))
                } catch (error) {
                    console.error('Pending Sync Failed: ', error);
                }
            }
            if (e.key === "completed-tasks-v2") {
                try {
                    const updatedValues = JSON.parse(e.newValue || "[]")
                    dispatch(syncDataTabsCompletedTasks(updatedValues))
                } catch (error) {
                    console.error('Completed Sync Failed: ', error);
                }
            }
            // else{
            // window.location.reload()
            // }
        }

        window.addEventListener("storage", sync)

        return () => {
            window.removeEventListener("storage", sync)
        }

    }, [dispatch])

}

export default SyncDataAcrossTabs