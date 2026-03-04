"use client";

import * as React from "react";
import { Button, Card, CardContent, Input, Modal, ModalHeader, ModalTitle, ModalBody, ModalFooter, Badge } from "@adgate/ui";
import { Download, Edit, Power, Plus, MapPin } from "lucide-react";

export default function QrCodesPage() {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [qrCodes, setQrCodes] = React.useState([
        { id: "1", location: "Main Dining", status: "Active", section: "Table 1-5", scans: 847, earnings: 31.40 },
        { id: "2", location: "Bar Area", status: "Active", section: "Bar Top", scans: 412, earnings: 15.20 },
        { id: "3", location: "Patio", status: "Inactive", section: "Entrance", scans: 105, earnings: 3.50 },
    ]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">QR Codes</h1>
                    <p className="text-sm text-gray-500">Manage your table QR codes and menus.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Generate New QR
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {qrCodes.map((qr) => (
                    <Card key={qr.id} className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-square w-full bg-gray-100 flex items-center justify-center p-6 border-b">
                            {/* Fake QR Code image pattern using CSS for MVP display */}
                            <div className="w-3/4 h-3/4 bg-white p-4 shadow-sm rounded-lg flex items-center justify-center border-4 border-gray-900 border-dashed relative">
                                <div className="absolute top-2 left-2 w-6 h-6 border-4 border-gray-900"></div>
                                <div className="absolute top-2 right-2 w-6 h-6 border-4 border-gray-900"></div>
                                <div className="absolute bottom-2 left-2 w-6 h-6 border-4 border-gray-900"></div>
                                <div className="w-12 h-12 bg-gray-900"></div>
                            </div>
                        </div>
                        <CardContent className="p-5">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{qr.location}</h3>
                                    <div className="mt-1 flex items-center text-sm text-gray-500">
                                        <MapPin className="mr-1 h-3 w-3" />
                                        {qr.section}
                                    </div>
                                </div>
                                <Badge variant={qr.status === "Active" ? "success" : "neutral"}>
                                    {qr.status}
                                </Badge>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                                <span className="font-medium text-gray-900">{qr.scans}</span> scans
                                <span>&middot;</span>
                                <span className="font-medium text-success">${qr.earnings.toFixed(2)}</span> earned
                            </div>

                            <div className="mt-6 flex items-center justify-between gap-2 border-t pt-4">
                                <Button variant="secondary" size="sm" className="flex-1">
                                    <Download className="mr-2 h-3 w-3" />
                                    PNG
                                </Button>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="px-2" title="Edit">
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="px-2 text-gray-400 hover:text-error hover:bg-error/10" title="Toggle Status">
                                        <Power className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ModalHeader>
                    <ModalTitle>Generate New QR Code</ModalTitle>
                </ModalHeader>
                <ModalBody className="space-y-4">
                    <Input label="Location Name" placeholder="e.g. Main Dining Room" />
                    <Input label="Table / Section Number" placeholder="e.g. Table 12" />
                    <Input label="Menu URL" placeholder="https://example.com/menu" type="url" />
                    <div className="flex items-center justify-between rounded-lg border p-4 bg-gray-50">
                        <div>
                            <p className="font-medium text-gray-900 text-sm">Enable Interstitial Ads</p>
                            <p className="text-xs text-gray-500 mt-1">If disabled, scans will go directly to menu.</p>
                        </div>
                        {/* Simple Toggle */}
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-brand-blue">
                            <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                        </button>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsModalOpen(false)}>Generate Code</Button>
                </ModalFooter>
            </Modal>

        </div>
    );
}
