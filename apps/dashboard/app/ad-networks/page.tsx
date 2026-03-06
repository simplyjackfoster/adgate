'use client';

import { useState, useEffect } from 'react';
import { useRequireAuth } from '@adgate/auth';
import { getNetworkOptions, updateNetworkSettings } from '@adgate/api-client';
import { useToast } from '@adgate/ui';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@adgate/ui';
import { Button } from '@adgate/ui';
import { Skeleton } from '@adgate/ui';
import type { NetworkOption, AdNetworkId } from '@adgate/types';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableItem({ option, onToggle }: { option: NetworkOption, onToggle: (id: AdNetworkId, val: boolean) => void }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: option.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="bg-white border text-sm rounded-lg p-4 flex items-center mb-3 shadow-sm hover:border-gray-300">
            <div {...attributes} {...listeners} className="cursor-grab mr-4 text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
            </div>
            <div className="flex-1 flex items-center justify-between">
                <div>
                    <h4 className="font-medium text-gray-900">{option.name}</h4>
                    <p className="text-gray-500 text-xs mt-0.5">{option.description}</p>
                    <div className="text-sm font-semibold text-green-600 mt-1">
                        Est. Revenue: ${((option.estimatedMonthlyCents || 0) / 100).toFixed(2)} / mo ({option.cpmRange})
                    </div>
                </div>
                <div>
                    <div className="flex items-center">
                        <span className={`mr-2 font-medium ${option.enabled ? 'text-green-600' : 'text-gray-400'}`}>
                            {option.enabled ? 'Enabled' : 'Disabled'}
                        </span>
                        <button
                            type="button"
                            disabled={option.locked}
                            onClick={() => onToggle(option.id, !option.enabled)}
                            className={`w-11 h-6 rounded-full transition-colors relative ${option.enabled ? 'bg-green-500' : 'bg-gray-200'} ${option.locked ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${option.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function AdNetworksPage() {
    useRequireAuth();
    const { toast } = useToast();
    const [options, setOptions] = useState<NetworkOption[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await getNetworkOptions();
            setOptions(data);
        } catch (err: any) {
            toast({ title: 'Error', description: err.message, variant: 'destructive' });
        } finally {
            setLoading(false);
        }
    };

    const handleDragEnd = (event: any) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setOptions((items) => {
                const oldIndex = items.findIndex(i => i.id === active.id);
                const newIndex = items.findIndex(i => i.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const handleToggle = (id: AdNetworkId, enabled: boolean) => {
        setOptions(items => items.map(opt => opt.id === id ? { ...opt, enabled } : opt));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const enabledNetworks = options.filter(o => o.enabled).map(o => o.id);
            const networkPriority = options.map(o => o.id);

            await updateNetworkSettings({ enabledNetworks, networkPriority });
            toast.success('Network settings saved successfully');
        } catch (err: any) {
            toast.error(err.message || 'Error saving settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="space-y-6">
                <div>
                    <Skeleton className="h-8 w-48 mb-2" />
                    <Skeleton className="h-4 w-96" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Ad Networks</h1>
                <p className="text-gray-500 mt-1">Manage which ad networks are allowed to bid on your inventory, and in what priority order. AdGate is your premium tier.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Programmatic Waterfall</CardTitle>
                    <CardDescription>Drag networks to reorder their priority. When AdGate lacks inventory, we check networks starting from the top.</CardDescription>
                </CardHeader>
                <CardContent>
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={options.map(o => o.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            <div className="mt-4">
                                {options.map(option => (
                                    <SortableItem key={option.id} option={option} onToggle={handleToggle} />
                                ))}
                            </div>
                        </SortableContext>
                    </DndContext>
                </CardContent>
                <CardFooter className="border-t pt-6 flex justify-end">
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
