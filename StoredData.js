import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUserGraduate, FaBuilding, FaBriefcase, FaSpinner } from 'react-icons/fa';

const StoredData = () => {
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [students, setStudents] = useState([]);
	const [companies, setCompanies] = useState([]);
	const [jobs, setJobs] = useState([]);

	useEffect(() => {
		const fetchAll = async () => {
			try {
				const [studentsRes, companiesRes, jobsRes] = await Promise.all([
					axios.get('/api/students'),
					axios.get('/api/companies'),
					axios.get('/api/jobs'),
				]);
				setStudents(studentsRes.data);
				setCompanies(companiesRes.data);
				setJobs(jobsRes.data);
			} catch (e) {
				setError('Failed to load stored data');
			} finally {
				setLoading(false);
			}
		};
		fetchAll();
	}, []);

	if (loading) {
		return (
			<div className="container text-center p-8">
				<FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
				<p>Loading stored data...</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="container text-center p-8">
				<p className="text-red-600">{error}</p>
			</div>
		);
	}

	return (
		<div className="container p-6">
			<div className="text-center mb-8">
				<h1 className="text-3xl font-bold mb-2">Stored Data</h1>
				<p className="text-lg text-gray-600">Snapshot of data currently stored on the server</p>
			</div>

			<div className="grid gap-8">
				{/* Students */}
				<div className="card">
					<div className="flex justify-between items-center mb-4">
						<h2 className="text-xl font-semibold flex items-center gap-2">
							<FaUserGraduate /> Students ({students.length})
						</h2>
					</div>
					{students.length === 0 ? (
						<p className="text-gray-600">No students registered yet.</p>
					) : (
						<div className="grid gap-4">
							{students.map(s => (
								<div key={s.id} className="border border-gray-200 rounded-lg p-4">
									<div className="flex justify-between">
										<div>
											<h3 className="font-semibold">{s.name}</h3>
											<p className="text-sm text-gray-600">{s.email}</p>
										</div>
										<span className="badge badge-primary">{s.experience || 0} yrs</span>
									</div>
									<p className="text-sm text-gray-700 mt-2">Education: {s.education}</p>
									{s.skills && s.skills.length > 0 && (
										<div className="flex flex-wrap gap-2 mt-2">
											{s.skills.map((skill, idx) => (
												<span key={idx} className="badge badge-secondary">{skill}</span>
											))}
										</div>
									)}
								</div>
							))}
						</div>
					)}
				</div>

				{/* Companies */}
				<div className="card">
					<div className="flex justify-between items-center mb-4">
						<h2 className="text-xl font-semibold flex items-center gap-2">
							<FaBuilding /> Companies ({companies.length})
						</h2>
					</div>
					{companies.length === 0 ? (
						<p className="text-gray-600">No companies registered yet.</p>
					) : (
						<div className="grid gap-4">
							{companies.map(c => (
								<div key={c.id} className="border border-gray-200 rounded-lg p-4">
									<div className="flex justify-between">
										<div>
											<h3 className="font-semibold">{c.name}</h3>
											<p className="text-sm text-gray-600">{c.email}</p>
										</div>
										<span className="badge badge-secondary">{c.industry || '—'}</span>
									</div>
									{c.description && (
										<p className="text-sm text-gray-700 mt-2">{c.description}</p>
									)}
								</div>
							))}
						</div>
					)}
				</div>

				{/* Jobs */}
				<div className="card">
					<div className="flex justify-between items-center mb-4">
						<h2 className="text-xl font-semibold flex items-center gap-2">
							<FaBriefcase /> Jobs ({jobs.length})
						</h2>
					</div>
					{jobs.length === 0 ? (
						<p className="text-gray-600">No jobs posted yet.</p>
					) : (
						<div className="grid gap-4">
							{jobs.map(j => (
								<div key={j.id} className="border border-gray-200 rounded-lg p-4">
									<div className="flex justify-between">
										<div>
											<h3 className="font-semibold">{j.title}</h3>
											<p className="text-sm text-gray-600">{j.location} • {j.type}</p>
										</div>
										<span className={`badge ${j.active ? 'badge-success' : 'badge-warning'}`}>{j.active ? 'Active' : 'Inactive'}</span>
									</div>
									<p className="text-sm text-gray-700 mt-2">{j.description}</p>
									{j.requirements && j.requirements.length > 0 && (
										<div className="flex flex-wrap gap-2 mt-2">
											{j.requirements.map((r, idx) => (
												<span key={idx} className="badge badge-primary">{r}</span>
											))}
										</div>
									)}
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default StoredData;


