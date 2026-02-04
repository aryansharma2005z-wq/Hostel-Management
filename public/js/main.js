// Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });

    // Delete confirmation
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            if (!confirm('Are you sure you want to delete this item?')) {
                event.preventDefault();
            }
        });
    });

    // Dynamic form fields
    const hostelSelect = document.getElementById('hostel_id');
    const roomSelect = document.getElementById('room_id');

    if (hostelSelect && roomSelect) {
        hostelSelect.addEventListener('change', function() {
            const hostelId = this.value;
            if (hostelId) {
                fetch(`/api/hostels/${hostelId}/rooms`)
                    .then(response => response.json())
                    .then(rooms => {
                        roomSelect.innerHTML = '<option value="">Select Room</option>';
                        rooms.forEach(room => {
                            roomSelect.innerHTML += `<option value="${room.id}">${room.room_number}</option>`;
                        });
                        roomSelect.disabled = false;
                    })
                    .catch(error => console.error('Error:', error));
            } else {
                roomSelect.innerHTML = '<option value="">Select Room</option>';
                roomSelect.disabled = true;
            }
        });
    }

    // Auto-dismiss alerts
    const alerts = document.querySelectorAll('.alert-dismissible');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.classList.add('fade');
            setTimeout(() => alert.remove(), 150);
        }, 3000);
    });
});


