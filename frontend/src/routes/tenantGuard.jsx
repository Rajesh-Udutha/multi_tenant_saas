import {Navigate, Outlet} from 'react-router-dom';

function TenantGuard() {

    const hostname = window.location.hostname;

    const isTenantDomain =
        hostname !== "localhost" &&
        hostname.split(".").length >= 2;

    if (!isTenantDomain) {
        return <Navigate to="/tenant-required" replace />;
    }

    return <Outlet />;
}

export default TenantGuard;