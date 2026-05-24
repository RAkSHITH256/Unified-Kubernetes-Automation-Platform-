const prisma = require('../prismaClient');

exports.getNotes = async (req, res) => {
  try {
    const { search, tag } = req.query;
    
    let whereClause = { userId: req.user.id };
    
    if (search) {
      whereClause.OR = [
        { title: { contains: search } }, // Prisma SQLite uses basic contains (case sensitive generally unless specified)
        { content: { contains: search } }
      ];
    }
    
    if (tag) {
      whereClause.tags = { contains: tag };
    }

    const notes = await prisma.note.findMany({
      where: whereClause,
      orderBy: [
        { isPinned: 'desc' },
        { updatedAt: 'desc' }
      ]
    });
    
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getNote = async (req, res) => {
  try {
    const note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, content, isPinned, tags } = req.body;
    
    const note = await prisma.note.create({
      data: {
        title,
        content,
        isPinned: isPinned || false,
        tags: tags || '',
        userId: req.user.id
      }
    });
    
    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { title, content, isPinned, tags } = req.body;
    
    let note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note = await prisma.note.update({
      where: { id: req.params.id },
      data: {
        title: title !== undefined ? title : note.title,
        content: content !== undefined ? content : note.content,
        isPinned: isPinned !== undefined ? isPinned : note.isPinned,
        tags: tags !== undefined ? tags : note.tags
      }
    });

    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    await prisma.note.delete({
      where: { id: req.params.id }
    });

    res.json({ message: 'Note removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.togglePin = async (req, res) => {
  try {
    let note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note = await prisma.note.update({
      where: { id: req.params.id },
      data: { isPinned: !note.isPinned }
    });

    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
