
import { useState } from "react";

import {
    Button,
    Input,
    StatusTag,
    Card,
    TableRow,
    Tabs,
    EmptyState,
    Alert
} from "../components/UIComponents";

import { Copy, Palette } from "lucide-react";

const colors = [
    { name: "Primary", value: "#705CF0" },
    { name: "Background", value: "#F7F8FC" },
    { name: "Surface", value: "#FFFFFF" },
    { name: "Main text", value: "#20243A" },
    { name: "Muted text", value: "#8990A3" },
    { name: "Success", value: "#239B70" },
    { name: "Warning", value: "#D98A32" },
    { name: "Danger", value: "#E05252" }
];

export default function DesignSystem() {
    const [activeTab, setActiveTab] = useState("Overview");
    const [inputValue, setInputValue] = useState("");
    const [demoTab, setDemoTab] = useState("All");

    return (
        <div className="page design-system-page">

            {/* Heading */}
            <div className="design-heading">
                <div>
                    <div className="page-eyebrow">NEXUS COMPONENT LIBRARY</div>
                    <h1>Design system</h1>
                    <p className="page-description">
                        A consistent visual language for all five applications.
                    </p>
                </div>

                <div className="design-version">
                    <Palette size={16} />
                    Version 1.0
                </div>
            </div>

            {/* Tabs */}
            <Tabs
                options={["Overview", "Components", "Guidelines"]}
                active={activeTab}
                onChange={setActiveTab}
            />

            {activeTab === "Overview" && (
                <>
                    {/* Colors */}
                    <Card title="01. Colour palette">
                        <p className="design-description">
                            Core colours used throughout the Nexus application.
                        </p>

                        <div className="color-grid">
                            {colors.map(color => (
                                <div className="color-item" key={color.name}>
                                    <div
                                        className="color-preview"
                                        style={{
                                            backgroundColor: color.value,
                                            border: color.value === "#FFFFFF"
                                                ? "1px solid #e5e7eb"
                                                : "none"
                                        }}
                                    />

                                    <strong>{color.name}</strong>
                                    <div className="color-value">
                                        {color.value}
                                        <button
                                            aria-label={`Copy ${color.name} color`}
                                            onClick={() =>
                                                navigator.clipboard?.writeText(color.value)
                                            }
                                        >
                                            <Copy size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Typography */}
                    <Card title="02. Typography">
                        <p className="design-description">
                            Manrope for headings and DM Sans for interface text.
                        </p>

                        <div className="type-example">
                            <span>Display heading · 30px / 800</span>
                            <h1>Build better together.</h1>
                        </div>

                        <div className="type-example">
                            <span>Section heading · 18px / 700</span>
                            <h2>Business overview</h2>
                        </div>

                        <div className="type-example">
                            <span>Body text · 13px / 400</span>
                            <p>
                                Manage projects, clients and business operations
                                from one unified workspace.
                            </p>
                        </div>

                        <div className="type-example">
                            <span>Caption · 10px / 500</span>
                            <small>LAST UPDATED · TODAY</small>
                        </div>
                    </Card>

                    {/* Spacing */}
                    <Card title="03. Spacing scale">
                        <p className="design-description">
                            Consistent spacing keeps layouts organised.
                        </p>

                        <div className="spacing-list">
                            {[4, 8, 12, 16, 24, 32, 48].map(size => (
                                <div className="spacing-item" key={size}>
                                    <strong>{size}px</strong>
                                    <div
                                        className="spacing-bar"
                                        style={{ width: `${size * 2}px` }}
                                    />
                                </div>
                            ))}
                        </div>
                    </Card>
                </>
            )}

            {activeTab === "Components" && (
                <div className="component-gallery">

                    <Card title="04. Buttons">
                        <p className="design-description">
                            Primary and secondary actions.
                        </p>
                        <div className="component-demo">
                            <Button>Save changes</Button>
                            <Button variant="secondary">Cancel</Button>
                            <Button disabled>Disabled</Button>
                        </div>
                    </Card>

                    <Card title="05. Input field">
                        <p className="design-description">
                            Standard text input with controlled value.
                        </p>
                        <Input
                            placeholder="Search something..."
                            value={inputValue}
                            onChange={event => setInputValue(event.target.value)}
                        />
                        <p className="input-preview">
                            {inputValue ? `Entered: ${inputValue}` : "Type to test the input."}
                        </p>
                    </Card>

                    <Card title="06. Status tags">
                        <p className="design-description">
                            Consistent status indicators across applications.
                        </p>
                        <div className="component-demo">
                            <StatusTag status="Completed" />
                            <StatusTag status="In progress" />
                            <StatusTag status="Pending" />
                            <StatusTag status="Blocked" />
                            <StatusTag status="Client review" />
                        </div>
                    </Card>

                    <Card title="07. Table row">
                        <p className="design-description">
                            Reusable row for project and task tables.
                        </p>
                        <TableRow
                            name="Website redesign"
                            owner="Sathvik"
                            status="In progress"
                        />
                    </Card>

                    <Card title="08. Tabs">
                        <p className="design-description">
                            Switch between related content.
                        </p>
                        <Tabs
                            options={["All", "Active", "Completed"]}
                            active={demoTab}
                            onChange={setDemoTab}
                        />
                        <p className="input-preview">
                            Selected tab: {demoTab}
                        </p>
                    </Card>

                    <Card title="09. Empty state">
                        <EmptyState
                            title="No projects found"
                            description="Create a project to get started."
                        />
                    </Card>

                    <Card title="10. Alerts">
                        <p className="design-description">
                            Feedback and important notifications.
                        </p>
                        <div className="alert-stack">
                            <Alert type="success" message="Changes saved successfully." />
                            <Alert type="warning" message="Payment is awaiting confirmation." />
                            <Alert type="danger" message="Something went wrong." />
                            <Alert type="info" message="A new update is available." />
                        </div>
                    </Card>

                </div>
            )}

            {activeTab === "Guidelines" && (
                <Card title="Design principles">
                    <div className="guideline-list">
                        <div>
                            <strong>Consistency</strong>
                            <p>Reuse the same buttons, cards, tags and spacing across all applications.</p>
                        </div>
                        <div>
                            <strong>Clarity</strong>
                            <p>Keep important information visible and easy to understand.</p>
                        </div>
                        <div>
                            <strong>Hierarchy</strong>
                            <p>Use typography, spacing and colour to establish clear priorities.</p>
                        </div>
                        <div>
                            <strong>Accessibility</strong>
                            <p>Use readable contrast, meaningful labels and keyboard-accessible controls.</p>
                        </div>
                        <div>
                            <strong>Responsiveness</strong>
                            <p>Design interfaces that adapt to laptop, tablet and mobile screens.</p>
                        </div>
                    </div>
                </Card>
            )}

        </div>
    );
}
