const express = require('express');
const cors = require('cors');
const app = express();
const fs = require('fs');

const port = 5000;
app.use(express.json());
app.use(cors());

app.get('/testApi', (req, res) => {
	fs.readFile('./data/data.json', 'utf-8', (err, data) => {
		if (err) {
			console.log(err.message);
			res.status(200).json('eRROR FOUND');
		}

		try {
			const jsonData = JSON.parse(data);
			res.json(jsonData);
		} catch (error) {
			console.log('Errro Foumnd');
		}
	});

	res.send('Hello');
});

app.put('/api/users', (req, res) => {
	console.log('29', req.body);
	// const {}
	fs.readFile('./data/data.json', 'utf-8', (err, data) => {
		if (err) {
			console.log(err.message);
			res.status(200).json('eRROR FOUND');
		}

		try {
			let fileContent = JSON.parse(data);
			fileContent.homesection = {
				title: req.body.name,
				subtitle: req.body.email
			};
			const jsonData = JSON.parse(data);
			console.log(jsonData);
			res.json(jsonData);
		} catch (error) {
			console.log('Errro Foumnd');
		}
	});

	fs.readFile('./data/data.json', 'utf8', (err, data) => {
		if (err)
			return res.status(500).json({
				error: 'Read error'
			});

		let fileContent = JSON.parse(data);

		// Update the homesection part of the file with the incoming body
		fileContent.homesection = {
			title: req.body.name,
			subtitle: req.body.email,
			paragraph: req.body.paragraph,
			button: req.body.button
		};
		//             title: req.body.title  fileContent.homesection.title,
		//             subtitle: req.body.subtitle
		//  fileContent.homesection.subtitle,
		//             paragraph: req.body.paragraph  fileContent.homesection.paragraph,
		//             button: req.body.button
		//  fileContent.homesection.button

		fs.writeFile(
			'./data/data.json',
			JSON.stringify(fileContent, null, 2),
			err => {
				if (err)
					return res.status(500).json({
						error: 'Write error'
					});
				res.json({
					message: 'Success!',
					updated: fileContent.homesection
				});
			}
		);
	});
});
app.get('/new', (req, res) => {
	fs.readFile('./data/data.json', 'utf-8', (err, data) => {
		if (err) {
			console.log(err.message);
			res.status(200).json('eRROR FOUND');
		}

		try {
			const jsonData = JSON.parse(data);
			console.log(jsonData);
			res.json(jsonData);
		} catch (error) {
			console.log('Errro Foumnd');
		}
	});
});
app.get('/users', (req, res) => {
	fs.readFile('./data/data.json', 'utf-8', (err, data) => {
		if (err) {
			return res.status(500).json({ error: 'Read error' });
		}

		try {
			const jsonData = JSON.parse(data);
			console.log(jsonData.homesection);
			res.json(jsonData.homesection);
		} catch (error) {
			return res.status(500).json({ error: 'Read error' });
		}
	});
});

app.get('/about', (req, res) => {
	fs.readFile('./data/data.json', 'utf-8', (err, data) => {
		if (err) {
			console.log(err.message);
			res.status(200).json('eRROR FOUND');
		}

		try {
			const jsonData = JSON.parse(data);
			console.log(jsonData.about);
			res.json(jsonData.about);
		} catch (error) {
			console.log(error);
		}
	});
});

app.listen(port, () => {
	console.log(`Server Listeming tio ${port}`);
});
