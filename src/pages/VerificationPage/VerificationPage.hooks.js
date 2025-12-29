
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useVerifyUserApiCall from "../../features/Verification/useVerifyUserApiCall";

const useVerificationPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    const { isLoading } = useVerifyUserApiCall({email, token});

    if (!email || !token) navigate('/bejelentkezes')

    return {
        isLoading
    };
};

export default useVerificationPage;
