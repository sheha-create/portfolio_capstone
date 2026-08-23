'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  Building,
  Calendar,
  MapPin,
  Trash2,
  Search,
  ClipboardList,
} from 'lucide-react';

type ApplicationStatus = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';

interface Application {
  id: string;
  company: string;
  role: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes: string;
}

const COLUMNS: {
  key: ApplicationStatus;
  title: string;
  textColor: string;
  badgeClass: string;
  dotColor: string;
}[] = [
  {
    key: 'Applied',
    title: 'Applied',
    textColor: 'text-slate-300',
    badgeClass: 'bg-slate-800 text-slate-300 border border-slate-700',
    dotColor: 'bg-slate-500',
  },
  {
    key: 'Screening',
    title: 'Recruiter Screen',
    textColor: 'text-sky-300',
    badgeClass: 'bg-sky-950 text-sky-300 border border-sky-800/50',
    dotColor: 'bg-sky-400',
  },
  {
    key: 'Interview',
    title: 'Technical Round',
    textColor: 'text-indigo-300',
    badgeClass: 'bg-indigo-950 text-indigo-300 border border-indigo-800/50',
    dotColor: 'bg-indigo-400',
  },
  {
    key: 'Offer',
    title: 'Offer Received',
    textColor: 'text-emerald-300',
    badgeClass: 'bg-emerald-950 text-emerald-300 border border-emerald-800/50',
    dotColor: 'bg-emerald-400',
  },
];

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Applied');
  const [newNotes, setNewNotes] = useState('');

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newRole.trim()) return;

    const entry: Application = {
      id: Date.now().toString(),
      company: newCompany.trim(),
      role: newRole.trim(),
      location: newLocation.trim() || 'Remote',
      appliedDate: new Date().toISOString().split('T')[0],
      status: newStatus,
      notes: newNotes.trim(),
    };

    setApps([entry, ...apps]);
    setNewCompany('');
    setNewRole('');
    setNewLocation('');
    setNewNotes('');
    setNewStatus('Applied');
    setIsAdding(false);
  };

  const handleStatusChange = (id: string, next: ApplicationStatus) =>
    setApps(apps.map((a) => (a.id === id ? { ...a, status: next } : a)));

  const handleDelete = (id: string) =>
    setApps(apps.filter((a) => a.id !== id));

  const filtered = apps.filter(
    (a) =>
      a.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalByStatus = (key: ApplicationStatus) =>
    filtered.filter((a) => a.status === key).length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">

      {/* ── Page Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-950/80 text-indigo-400 border border-indigo-800/60 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              Pipeline Manager
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Job Application Tracker
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Add and track your internship and job applications across each interview stage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Application
        </button>
      </div>

      {/* ── Add Modal ────────────────────────────────────────────────────────── */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add New Application</h2>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-slate-400 hover:text-white text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddApp} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">
                  Company Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="e.g. IBM, Microsoft, Deloitte"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">
                  Role / Position <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="e.g. AI Developer Intern, Data Analyst"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Location</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Remote / City"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Current Stage</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Screening">Recruiter Screen</option>
                    <option value="Interview">Technical Round</option>
                    <option value="Offer">Offer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Notes & Next Steps</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g. Follow up by Friday, referral from..."
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-slate-200 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Search Bar ───────────────────────────────────────────────────────── */}
      {apps.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by company or role..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      )}

      {/* ── Empty State ──────────────────────────────────────────────────────── */}
      {apps.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
            <ClipboardList className="w-7 h-7 text-slate-500" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">No Applications Yet</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-sm">
              Add your first job or internship application to start tracking your pipeline.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Your First Application
          </button>
        </div>
      )}

      {/* ── Kanban Board ─────────────────────────────────────────────────────── */}
      {apps.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {COLUMNS.map((col) => {
            const colApps = filtered.filter((a) => a.status === col.key);
            return (
              <div
                key={col.key}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 space-y-3 min-h-[300px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                    <span className={`text-xs font-bold ${col.textColor}`}>{col.title}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${col.badgeClass}`}>
                    {totalByStatus(col.key)}
                  </span>
                </div>

                {/* Cards */}
                <div className="space-y-3">
                  {colApps.map((app) => (
                    <div
                      key={app.id}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-white">{app.company}</p>
                          <p className="text-xs text-slate-300 mt-0.5">{app.role}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(app.id)}
                          className="text-slate-600 hover:text-rose-400 transition-colors p-1 rounded"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3 text-[10px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {app.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {app.appliedDate}
                        </span>
                      </div>

                      {app.notes && (
                        <p className="text-xs text-slate-400 bg-slate-900/80 rounded-lg p-2.5 border border-slate-800/60 leading-relaxed">
                          {app.notes}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px]">
                        <span className="text-slate-500">Move to:</span>
                        <select
                          value={app.status}
                          onChange={(e) =>
                            handleStatusChange(app.id, e.target.value as ApplicationStatus)
                          }
                          className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-300 focus:outline-none"
                        >
                          <option value="Applied">Applied</option>
                          <option value="Screening">Screening</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                        </select>
                      </div>
                    </div>
                  ))}

                  {colApps.length === 0 && (
                    <div className="py-8 text-center text-xs text-slate-600 border border-dashed border-slate-800/60 rounded-xl">
                      No applications
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
