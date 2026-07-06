import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetUserInfoQuery } from "../features/api/apiSlice";
import { setUser } from "../features/auth/authSlice";

function UserLoader() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { data } = useGetUserInfoQuery(undefined, { skip: !token });

  useEffect(() => {
    if (data) {
      dispatch(setUser(data));
    }
  }, [data, dispatch]);

  return null;
}

export default UserLoader;
