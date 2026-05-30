import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import { setuserdata } from "../redux/user_slice.js";

const useCurrentUser = () => {
    const dispatch = useDispatch();
    const { userdata } = useSelector(state => state.user);

    useEffect(() => {
        const fetchuser = async () => {
            try {
                const result = await axios.get(
                    "http://localhost:8000/api/currentuser",
                    { withCredentials: true }
                );
                dispatch(setuserdata(result.data));
            } catch (error) {
                console.log("Error fetching current user:", error);
            }
        };

        fetchuser();
    }, [dispatch]);

    return userdata;
};

export default useCurrentUser;