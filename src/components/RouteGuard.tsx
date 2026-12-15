"use client";

import { useEffect, useState } from 'react';
import { usePathname } from '@/i18n/routing';
import { protectedRoutes, routes } from '@/app/resources/config';
import { Button } from '@/once-ui/components/Button';
import { Flex } from '@/once-ui/components/Flex';
import { Heading } from '@/once-ui/components/Heading';
import { Input } from '@/once-ui/components/Input';
import { Spinner } from '@/once-ui/components/Spinner';

interface RouteGuardProps {
    children: React.ReactNode;
}

const dynamicRoutes = ['/blog', '/work'] as const;

function isPathEnabled(pathname: string | null) {
    if (!pathname) return false;

    if (pathname in routes) {
        return routes[pathname as keyof typeof routes];
    }

    return dynamicRoutes.some((route) =>
        pathname.startsWith(route) && routes[route]
    );
}

function isPasswordProtected(pathname: string | null) {
    return Boolean(
        pathname && protectedRoutes[pathname as keyof typeof protectedRoutes]
    );
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
    const pathname = usePathname();
    const [isRouteEnabled, setIsRouteEnabled] = useState(() => isPathEnabled(pathname));
    const [isPasswordRequired, setIsPasswordRequired] = useState(() => isPasswordProtected(pathname));
    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [loading, setLoading] = useState(() => isPasswordProtected(pathname));

    useEffect(() => {
        const performChecks = async () => {
            const routeEnabled = isPathEnabled(pathname);
            const passwordProtected = isPasswordProtected(pathname);

            setIsRouteEnabled(routeEnabled);
            setIsPasswordRequired(passwordProtected);

            if (!passwordProtected) {
                setIsAuthenticated(false);
                setLoading(false);
                return;
            }

            setLoading(true);
            const response = await fetch('/api/check-auth');
            setIsAuthenticated(response.ok);
            setLoading(false);
        };

        performChecks();
    }, [pathname]);

    const handlePasswordSubmit = async () => {
        const response = await fetch('/api/authenticate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
        });

        if (response.ok) {
            setIsAuthenticated(true);
            setError(undefined);
        } else {
            setError('Incorrect password');
        }
    };

    if (loading) {
        return (
        <Flex fillWidth paddingY="128" justifyContent="center">
            <Spinner />
        </Flex>
        );
    }

    if (!isRouteEnabled) {
        return (
        <Flex fillWidth paddingY="128" justifyContent="center">
            <Spinner />
        </Flex>
        );
    }

    if (isPasswordRequired && !isAuthenticated) {
        return (
        <Flex
            fillWidth paddingY="128" maxWidth={24} gap="24"
            justifyContent="center" direction="column" alignItems="center">
            <Heading align="center" wrap="balance">
                This page is password protected
            </Heading>
            <Input
                id="password"
                type="password"
                label="Enter password"
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                    setError(undefined);
                }}
                error={error}/>
            <Button onClick={handlePasswordSubmit} size="l">
                Submit
            </Button>
        </Flex>
        );
    }

    return <>{children}</>;
};

export { RouteGuard };