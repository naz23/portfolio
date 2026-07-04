import React from 'react';
import { Database, Server, BrainCircuit, LayoutDashboard, ArrowRight } from 'lucide-react';
import './AIWorkflow.css';

const AIWorkflow = () => {
  const steps = [
    {
      id: 1,
      icon: <Database size={28} />,
      title: "Data Ingestion (IoT/Edge)",
      description: "Collecting massive streams of telemetry data via MQTT/CoAP from legacy systems, sensors, and edge devices.",
      color: "var(--clr-primary-400)"
    },
    {
      id: 2,
      icon: <Server size={28} />,
      title: "Data Processing Engine (Backend)",
      description: "Robust real-time backend architecture running on Node.js/Go to structure, sanitize, and route the ingested data.",
      color: "var(--clr-accent-emerald)"
    },
    {
      id: 3,
      icon: <BrainCircuit size={28} />,
      title: "AI Engine (ML & LLMs)",
      description: "Running predictive analytics for anomaly detection alongside Generative AI (LLMs) to interpret complex patterns and automate dynamic workflows.",
      color: "var(--clr-primary-500)"
    },
    {
      id: 4,
      icon: <LayoutDashboard size={28} />,
      title: "Actionable Insights (Full Stack UI)",
      description: "Visualizing the AI-processed output on responsive, real-time dashboards through comprehensive data analysis and intelligent reporting.",
      color: "var(--clr-primary-300)"
    }
  ];

  return (
    <section id="workflow" className="section ai-workflow-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-primary">System Architecture</span>
          <h2>AI in <span className="text-gradient">System Workflow</span></h2>
          <p>A seamless vertical pipeline from edge devices to intelligent insights.</p>
        </div>

        <div className="workflow-timeline">
          {steps.map((step, index) => (
            <div key={step.id} className="workflow-step">
              <div className="workflow-connector">
                <div className="workflow-icon-box glass" style={{ color: step.color }}>
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className="workflow-line">
                    <ArrowRight size={20} className="arrow-pulse" />
                  </div>
                )}
              </div>
              <div className="workflow-content glass">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIWorkflow;
