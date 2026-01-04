import { Fragment, useState } from 'react';
import type { Place } from '../api/Place'
import { search } from '../api/search';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"


interface LocationSearchProps {
    onPlaceClick: (place: Place) => void;
}

export default function LocationSearch({ onPlaceClick }: LocationSearchProps) {

    const [places, setPlaces] = useState<Place[]>([]);
    const [term, setTerm] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const results = await search(term)
        setPlaces(results);
    }

    return (
        <div className="h-full flex flex-col p-4 bg-background border-r border-border">
            <div className="mb-6 px-3">
                <h1 className="text-xl font-bold mb-4">Location Search</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid w-full items-center gap-1.5">
                        <Label htmlFor="term">Search</Label>
                        <div className="flex space-x-2">
                            <Input
                                id='term'
                                value={term}
                                onChange={e => setTerm(e.target.value)}
                                placeholder="Search place..."
                                className="bg-secondary/50"
                            />
                            <Button type="submit" variant="secondary">Search</Button>
                        </div>
                    </div>
                </form>
            </div>

            <div className="flex-1 overflow-auto px-3">
                <div className="grid gap-2">
                    {
                        places.map((place) => {
                            return <Fragment key={place.id}>
                                <div className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-accent transition-colors">
                                    <p className='text-sm font-medium'>{place.name}</p>
                                    <Button
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => onPlaceClick(place)}
                                    >
                                        Go
                                    </Button>
                                </div>
                            </Fragment>
                        })
                    }
                    {places.length === 0 && term && (
                        <p className="text-sm text-muted-foreground text-center py-4">No results found.</p>
                    )}
                </div>
            </div>
        </div>
    )
}
