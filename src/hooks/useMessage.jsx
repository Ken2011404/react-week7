import { useDispatch } from "react-redux";
import { createAsyncMessage } from "../slice/messageSlice";

function useMessage() {
  const dispatch = useDispatch();

  const showSuccessMessage = (message) => {
    dispatch(createAsyncMessage({ success: true, message }));
  };

  const showFailureMessage = (message) => {
    dispatch(createAsyncMessage({ success: false, message }));
  };
  return { showSuccessMessage, showFailureMessage };
}
export default useMessage;
