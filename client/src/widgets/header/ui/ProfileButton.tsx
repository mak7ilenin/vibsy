import { Button } from '@/shared/ui/button';
import { User } from 'lucide-react';

export default function ProfileButton() {
    return (
        <Button variant='secondary' size='icon-lg' className='group' >
            <User
                strokeWidth={2}
                className="
                    w-full
                    transition-all 
                    group-hover:text-primary
                "
            />
        </Button>
    )
}
