import { NextResponse } from 'next/server';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function GET(request, { params }) {
  try {
    const response = await axios.get(`${API_URL}/courses/${params.id}`);
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: error.response?.status || 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const response = await axios.delete(`${API_URL}/courses/${params.id}`);
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: error.response?.status || 500 }
    );
  }
}


