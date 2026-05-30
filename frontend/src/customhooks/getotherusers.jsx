import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import axios from "axios"
import { setotherusers } from "../redux/user_slice.js"

const useOtherUsers = () => {
    const dispatch = useDispatch()
    const { userdata } = useSelector(state => state.user)
    
    useEffect(() => {
        const fetchusers = async () => {
            try {
                if (!userdata?._id) return
                
                const result = await axios.get("http://localhost:8000/api/otherusers", { withCredentials: true })
                dispatch(setotherusers(result.data))
            } catch (error) {
                console.log("Error fetching other users:", error)
            }
        }
        
        fetchusers()
    }, [userdata, dispatch])
}

export default useOtherUsers