using System;
using System.Windows.Forms;

public class Form1 : Form {
    public Form1() {
        var button = new Button();
        button.Text = "Delete Production";
        button.Click += (s, e) => MessageBox.Show("probably deleted");
        Controls.Add(button);
    }
}

