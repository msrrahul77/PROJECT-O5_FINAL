import React from 'react';

const App = () => {
	const handleSubmit = e => {
		e.preventDefault();
		const name = e.target.name.value;
		const email = e.target.email.value;
		const paragraph = e.target.paragraph.value;
		const button = e.target.button.value;
		console.log(name, email, paragraph, button);
		const data = { name, email, paragraph, button };
		fetch('http://localhost:5000/api/users', {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
			.then(data => console.log(data))
			.catch(error => console.log(error));
	};
	return (
		<div>
			<form onSubmit={handleSubmit}>
				<h1>Name</h1>
				<input id="name" type="text" />
				<h1>Email</h1>
				<input id="email" type="email" />
				<h1>Paragragh</h1>
				<input id="paragraph" type="text" />
				<h1>Button</h1>
				<input id="button" type="text" />
				<button onClick={() => handleSubmit}>Submit</button>
			</form>
		</div>
	);
};

export default App;
