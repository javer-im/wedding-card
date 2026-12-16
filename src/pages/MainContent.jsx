import Hero from '@/pages/Hero'
import Events from '@/pages/Events'
import Location from '@/pages/Location';
import Wishes from '@/pages/Wishes';
import Gifts from '@/pages/Gifts';
import { SHOW_GIFTS_SECTION } from '@/config/config';

// Main Invitation Content
export default function MainContent() {
    return (
        <>
            <Hero />
            <Events />
            <Location />
            {SHOW_GIFTS_SECTION && <Gifts />}
            <Wishes />
        </>
    )
}