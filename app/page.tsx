"use client";

import { useEffect, useState } from "react";

type Student = {
    student_id: number;
    name: string;
    surname: string;
    email: string;
};

export default function Home() {
    const [students, setStudents] = useState<Student[]>([]);
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");

    async function loadStudents() {
        const response = await fetch("/api/students");
        const data = await response.json();
        setStudents(data);
    }

    useEffect(() => {
        loadStudents();
    }, []);

    async function addStudent(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        await fetch("/api/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, surname, email }),
        });
        setName("");
        setSurname("");
        setEmail("");
        loadStudents();
    }

    return (
        <main className="app-shell">
            <section className="dashboard">
                <header className="page-header">
                    <div>
                        <p className="eyebrow">PrismaSchool</p>
                        <h1>Students Management</h1>
                    </div>
                </header>

                <section className="panel add-panel" aria-labelledby="add-student-title">
                    <h2 id="add-student-title">Add a student</h2>
                    <form className="student-form" onSubmit={addStudent}>
                        <label>
                            <span>Name</span>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter name"
                                required
                            />
                        </label>
                        <label>
                            <span>Surname</span>
                            <input
                                value={surname}
                                onChange={(e) => setSurname(e.target.value)}
                                placeholder="Enter surname"
                                required
                            />
                        </label>
                        <label>
                            <span>Email</span>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                required
                            />
                        </label>
                        <button type="submit">Add Student</button>
                    </form>
                </section>

                <section className="panel students-panel" aria-labelledby="students-title">
                    <div className="section-heading">
                        <h2 id="students-title">Students</h2>
                        <span className="student-count">{students.length}</span>
                    </div>

                    {students.length === 0 ? (
                        <p className="empty-state">No students yet</p>
                    ) : (
                        <div className="student-list">
                            {students.map((student) => (
                                <article className="student-card" key={student.student_id}>
                                    <div className="avatar" aria-hidden="true">
                                        {student.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="student-details">
                                        <h3>{student.name} {student.surname}</h3>
                                        <p>{student.email}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </section>
        </main>
    );
}