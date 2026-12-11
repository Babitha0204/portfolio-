

@app.route('/api/students/<int:student_id>', methods=['PUT'])
def update_student(student_id):
    data = request.get_json()

    if student_id not in students:
        return jsonify({"error": "Student not found"}), 404

    if not data:
        return jsonify({"error": "No data provided"}), 400

    students[student_id].update(data)

    return jsonify({
        "status": "updated",
        "student_id": student_id,
        "student": students[student_id]
    })


if __name__ == '__main__':
    # Runs the server on http://127.0.0.1:5000
    app.run(debug=True)